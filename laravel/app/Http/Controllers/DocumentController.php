<?php
namespace App\Http\Controllers;

use Illuminate\Http\{Request,UploadedFile};
use Illuminate\Support\Facades\{DB,Crypt};
use Illuminate\Validation\ValidationException;

class DocumentController
{
    public const PART_SIZE=2097152;

    private static function owner(Request $request): string
    {
        return hash('sha256',$request->session()->getId());
    }

    public function stage(Request $request)
    {
        $part=$request->validate([
            'upload'=>'required|uuid',
            'sequence'=>'required|integer|between:0,4',
            'data'=>'required|string|max:2796204',
        ]);
        $raw=base64_decode($part['data'],true);
        abort_if($raw===false || $raw==='' || strlen($raw)>self::PART_SIZE,422);
        DB::table('document_parts')->where('expires_at','<',now())->delete();
        $created=DB::table('document_parts')->insertOrIgnore([
            'upload'=>$part['upload'],'sequence'=>$part['sequence'],
            'owner'=>self::owner($request),'expires_at'=>now()->addMinutes(30),
            'ciphertext'=>Crypt::encryptString($raw),
        ]);
        abort_unless($created,409);
        return response()->noContent();
    }

    // Reconstruct one file at a time for the same signature checks as multipart requests.
    public static function assemble(Request $request,array $manifest,string $kind): UploadedFile
    {
        $tmp=tempnam(sys_get_temp_dir(),'shams-');
        if($tmp===false) throw new \RuntimeException('Temporary storage unavailable.');
        register_shutdown_function(static function()use($tmp){if(is_file($tmp))unlink($tmp);});
        $parts=DB::table('document_parts')->where('upload',$manifest['upload'])
            ->where('owner',self::owner($request))->where('expires_at','>',now())
            ->orderBy('sequence')->get();
        $max=$kind==='applications'?5*1024*1024:10*1024*1024;
        $size=0;
        foreach($parts as $i=>$row){
            $raw=Crypt::decryptString($row->ciphertext);
            $size+=strlen($raw);
            if($i!==$row->sequence || $size>$max || file_put_contents($tmp,$raw,FILE_APPEND)!==strlen($raw)){
                throw ValidationException::withMessages(['files'=>'Invalid upload size or sequence.']);
            }
        }
        if($size<1024 || $size!==(int)$manifest['bytes'] || count($parts)!==(int)$manifest['parts']){
            throw ValidationException::withMessages(['files'=>'Incomplete or expired upload.']);
        }
        return new UploadedFile($tmp,$manifest['name'],null,null,true);
    }

    public static function attach(Request $request,string $key,UploadedFile $file,?array $manifest):void
    {
        if($manifest){
            $count=DB::table('document_parts')->where('upload',$manifest['upload'])
                ->where('owner',self::owner($request))->where('expires_at','>',now())
                ->update(['attachment_id'=>$key,'owner'=>null,'expires_at'=>null]);
            abort_unless($count===(int)$manifest['parts'],409);
            return;
        }
        $stream=fopen($file->getRealPath(),'rb');
        $i=0;
        while(!feof($stream)){
            $raw=fread($stream,self::PART_SIZE);
            if($raw===false) throw new \RuntimeException('Upload read failed.');
            if($raw==='') break;
            DB::table('document_parts')->insert(['upload'=>$key,'attachment_id'=>$key,
                'sequence'=>$i++,'ciphertext'=>Crypt::encryptString($raw)]);
        }
        fclose($stream);
    }

    public static function read(string $id,string $checksum):string
    {
        $bytes='';
        foreach(DB::table('document_parts')->where('attachment_id',$id)->orderBy('sequence')->cursor() as $row){
            $bytes.=Crypt::decryptString($row->ciphertext);
        }
        abort_unless(hash_equals($checksum,hash('sha256',$bytes)),500);
        return $bytes;
    }
}
