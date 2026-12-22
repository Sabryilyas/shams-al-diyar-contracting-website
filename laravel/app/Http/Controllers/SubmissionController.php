<?php
namespace App\Http\Controllers;

use App\Site;
use App\Jobs\NotifyDesk;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Crypt,URL};
use Illuminate\Support\Str;
use Illuminate\Validation\{Rule,ValidationException};
use Illuminate\Http\UploadedFile;

class SubmissionController
{
    private function verify(UploadedFile $file,string $kind):void
    {
        $ext=strtolower($file->getClientOriginalExtension());
        $head=file_get_contents($file->getRealPath(),false,null,0,1024);
        $valid=match($ext){
            'pdf'=>str_starts_with($head,'%PDF-'),
            'doc','xls'=>str_starts_with($head,hex2bin('d0cf11e0a1b11ae1')),
            'docx','xlsx'=>$this->office($file,$ext==='docx'?'word/document.xml':'xl/workbook.xml'),
            'dwg'=>preg_match('/^AC10\d\d/',$head),
            'dxf'=>preg_match('/^(AutoCAD Binary DXF|\s*0\s+SECTION\b)/i',$head),
            'jpg','jpeg','png','webp'=>($img=@getimagesize($file->getRealPath())) && $img['mime']==='image/'.($ext==='jpg'?'jpeg':$ext),
            'mp4','mov'=>substr($head,4,4)==='ftyp',
            'webm'=>str_starts_with($head,hex2bin('1a45dfa3')) && str_contains($head,'webm'),
            default=>false
        };
        if(!$valid || ($kind==='applications' && !in_array($ext,['doc','docx','pdf'])) ||
            preg_match('/[\x00-\x1f\x7f\/\\\\]/',$file->getClientOriginalName()) ||
            strlen($file->getClientOriginalName())>180)
            throw ValidationException::withMessages(['files'=>request('locale')==='ar'?'نوع الملف غير صالح.':'Invalid document or file format.']);
    }
    private function office(UploadedFile $file,string $entry):bool
    {
        $zip=new \ZipArchive;
        return $zip->open($file->getRealPath())===true && $zip->locateName($entry)!==false &&
            $zip->locateName('[Content_Types].xml')!==false;
    }
    public function store(Request $r,string $kind)
    {
        $phone=['string','regex:/^\+?[0-9 ()-]{7,25}$/','regex:/(?:\D*\d){7}/'];
        $short='nullable|string|max:255';
        $rules=['locale'=>'required|in:ar,en','email'=>'required|string|email:rfc|max:254','consent'=>'accepted',
            'website'=>'prohibited','phone'=>[$kind==='contact'?'nullable':'required',...$phone],
            'whatsapp'=>['nullable',...$phone],'files'=>'sometimes|array|max:'.($kind==='applications'?1:10),
            'files.*'=>'required|file|min:1|max:'.($kind==='applications'?5120:10240)];
        $rules+=match($kind){
            'contact'=>['name'=>'required|string|min:2|max:150','subject'=>'required|string|min:3|max:255',
                'message'=>'required|string|min:10|max:10000','preferredChannel'=>'nullable|in:phone,email,whatsapp'],
            'applications'=>['vacancyId'=>$short,'vacancyTitle'=>'required|string|min:2|max:255','department'=>$short,
                'applicantName'=>'required|string|min:2|max:150','nationality'=>$short,'yearsExperience'=>'required|numeric|between:0,60',
                'currentLocation'=>'required|string|min:2|max:255','qualifications'=>'nullable|string|max:3000','coverNote'=>'nullable|string|max:10000'],
            'quotations'=>['clientName'=>'required|string|min:2|max:150','contactPerson'=>'required|string|min:2|max:150',
                'companyName'=>$short,'projectLocation'=>'required|string|min:2|max:255','industrySector'=>$short,
                'serviceIds'=>'required|array|list|min:1|max:50','serviceIds.*'=>['string','distinct',Rule::in(DB::table('content')->where('kind','services')->where('fields->status','published')->pluck('id'))],
                'estimatedAreaSqm'=>$short,'expectedStartDate'=>'nullable|date_format:Y-m-d','budgetRange'=>$short,
                'scopeDetails'=>'required|string|min:15|max:10000']
        };
        $rules+=[
            'uploads'=>'sometimes|array|list|max:'.($kind==='applications'?1:10),
            'uploads.*'=>'array:upload,name,bytes,parts',
            'uploads.*.upload'=>'required|uuid|distinct',
            'uploads.*.name'=>'required|string|max:180',
            'uploads.*.bytes'=>'required|integer|between:1024,10485760',
            'uploads.*.parts'=>'required|integer|between:1,5',
        ];
        if($kind==='contact') $rules['uploads']=$rules['files']='prohibited';
        $lang=$r->input('locale')==='ar'?'ar':'en';
        $messages=json_decode(file_get_contents(database_path($lang.'.json')),true)['validation'];
        $feedback=[];
        foreach(['email'=>'invalidEmail','phone'=>'invalidPhone','whatsapp'=>'invalidWhatsapp','name'=>'nameMin',
            'applicantName'=>'nameMin','clientName'=>'nameMin','contactPerson'=>'contactPersonMin','serviceIds'=>'serviceRequired',
            'projectLocation'=>'locationRequired','scopeDetails'=>'scopeMin','subject'=>'subjectMin','message'=>'messageMin',
            'vacancyTitle'=>'vacancyRequired','yearsExperience'=>'experienceInvalid','consent'=>'consentRequired',
            'files'=>'attachmentMaxCount','files.*'=>$kind==='applications'?'cvTooLarge':'attachmentTooLarge'] as $field=>$message){
            foreach(['accepted','required','min','regex','email','numeric','between','max','uploaded'] as $rule){
                $feedback["$field.$rule"]=$messages[$message];
            }
        }
        $payload=$r->validate($rules,$feedback);
        if(!empty($payload['vacancyId'])){
            $opening=DB::table('content')->where('kind','vacancies')->where('id',$payload['vacancyId'])->where('fields->isOpen',true)->first();
            if(!$opening) throw ValidationException::withMessages(['vacancyId'=>'Vacancy unavailable.']);
            $payload['vacancyTitle']=json_decode($opening->fields,true)['title'][$payload['locale']];
        }
        $files=$payload['files']??[];
        $manifests=$payload['uploads']??[];
        unset($payload['files'],$payload['uploads']);
        abort_if($files && $manifests,422);
        foreach($manifests as $manifest) $files[]=DocumentController::assemble($r,$manifest,$kind);
        foreach($files as $file) $this->verify($file,$kind);
        $id=(string)Str::uuid();
        $ref='SAD-'.strtoupper(substr($kind,0,2)).'-'.strtoupper(bin2hex(random_bytes(6)));
        DB::transaction(function()use($kind,$id,$payload,$ref,$files,$manifests,$r){
                DB::table('submissions')->insert(['id'=>$id,'reference'=>$ref,'kind'=>$kind,'status'=>Site::STATUS[$kind][0],
                    'payload'=>Crypt::encrypt($payload),'created_at'=>now(),'updated_at'=>now()]);
                foreach($files as $index=>$file){
                    $key=(string)Str::uuid();
                    DB::table('attachments')->insert(['id'=>$key,'submission_id'=>$id,'filename'=>Crypt::encryptString($file->getClientOriginalName()),
                        'bytes'=>$file->getSize(),'checksum'=>hash_file('sha256',$file->getRealPath())]);
                    DocumentController::attach($r,$key,$file,$manifests[$index]??null);
                }
                NotifyDesk::dispatch($id,false);
                if($kind!=='contact') NotifyDesk::dispatch($id,true);
        });
        // A mail outage must not turn a committed submission into a client retry.
        if(config('serverless.enabled')) rescue(fn()=>MaintenanceController::deliver(2));
        return response()->json(['referenceCode'=>$ref],201);
    }
    public static function records(string $kind)
    {
        Site::guard($kind==='contact'?'enquiries':$kind);
        $rows=DB::table('submissions')->where('kind',$kind)->latest()->paginate(30);
        foreach($rows as $row){
            $row->payload=Crypt::decrypt($row->payload);
            $row->files=DB::table('attachments')->where('submission_id',$row->id)->get()->map(fn($f)=>[
                'name'=>Crypt::decryptString($f->filename),'bytes'=>$f->bytes,
                'url'=>URL::temporarySignedRoute('download',now()->addMinutes(5),['id'=>$f->id])]);
        }
        return $rows;
    }
    public function update(Request $r,string $kind,string $id)
    {
        Site::guard($kind==='contact'?'enquiries':$kind);
        $data=$r->validate(['status'=>['required',Rule::in(Site::STATUS[$kind])]]);
        abort_unless(DB::table('submissions')->where(compact('id','kind'))->update($data+['updated_at'=>now()]),404);
        $module=$kind==='contact'?'enquiries':$kind;
        return $r->expectsJson()?response()->noContent():redirect('/admin-preview#'.$module)->with('saved',true);
    }
    public function download(string $id)
    {
        $file=DB::table('attachments')->join('submissions','submission_id','=','submissions.id')->where('attachments.id',$id)->first();
        abort_unless($file,404);
        Site::guard($file->kind);
        $bytes=DocumentController::read($id,$file->checksum);
        if(request()->hasHeader('X-Document-Part')){
            $part=filter_var(request()->header('X-Document-Part'),FILTER_VALIDATE_INT);
            abort_if($part===false || $part<0 || $part>=ceil(strlen($bytes)/DocumentController::PART_SIZE),416);
            return response()->json(['data'=>base64_encode(substr($bytes,$part*DocumentController::PART_SIZE,DocumentController::PART_SIZE))]);
        }
        $name=Crypt::decryptString($file->filename);
        return response()->streamDownload(fn()=>print($bytes),$name,['Content-Type'=>'application/octet-stream','X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private, no-store']);
    }
}
