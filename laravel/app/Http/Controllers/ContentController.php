<?php
namespace App\Http\Controllers;

use App\Site;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class ContentController
{
    // A shared field definition drives the editor and the server allowlist.
    public static function fields(string $module):array
    {
        $base=['slug'=>'slug','title'=>'text'];
        return match($module){
            'services'=>$base+['category'=>'text','shortDescription'=>'text','fullDescription'=>'text','deliverables'=>'list','specifications'=>'list','image'=>'image','iconName'=>'string','order'=>'number','status'=>'published,pending_approval','featured'=>'bool'],
            'projects'=>$base+['category'=>'text','sector'=>'string','location'=>'text','status'=>'completed,ongoing,upcoming','year'=>'string','clientType'=>'text','scope'=>'list','summary'=>'text','image'=>'image','gallery'=>'images','beforeImage'=>'image','afterImage'=>'image','startDate'=>'date','completionDate'=>'date','clientName'=>'string','featured'=>'bool','isCaseStudy'=>'bool'],
            'vacancies'=>$base+['department'=>'text','location'=>'text','employmentType'=>'full_time,contract,part_time','experienceRequired'=>'text','summary'=>'text','responsibilities'=>'list','requirements'=>'list','isOpen'=>'bool'],
            'banners'=>['placement'=>'top_announcement,hero_highlight,careers_notice,quotation_cta','title'=>'text','subtitle'=>'text','ctaLabel'=>'text','ctaHref'=>'link','active'=>'bool','variant'=>'navy,gold,surface'],
            'testimonials'=>['quote'=>'text','authorName'=>'text','roleOrCompany'=>'text','projectType'=>'text','rating'=>'rating','visible'=>'bool'],
            'contact'=>['companyName'=>'text','slogan'=>'text','phone'=>'phone','email'=>'email','whatsappUrl'=>'url','ownerName'=>'string','address'=>'text','cityCountry'=>'text','workingHours'=>'text'],
            'social'=>array_fill_keys(['socialLinks.linkedin','socialLinks.facebook','socialLinks.instagram','socialLinks.x'],'url'),
            'website-content'=>array_fill_keys(['contentOverrides.heroHeadline','contentOverrides.heroSubheadline','contentOverrides.aboutStory','contentOverrides.mission','contentOverrides.vision','maintenanceNotice'],'text'),
            'languages'=>['defaultLocale'=>'en,ar'],
            'seo'=>['defaultTitle'=>'text','defaultDescription'=>'text','titleTemplate'=>'string','keywords'=>'list','ogImage'=>'image','canonicalBaseUrl'=>'url'],
            default=>abort(404)
        };
    }
    public function save(Request $r,string $module,?string $id=null)
    {
        Site::guard($module);
        $kind=in_array($module,Site::SETTINGS)?'settings':$module;
        if(in_array($kind,['settings','seo'])) $id=$kind;
        $row=$id?DB::table('content')->where(compact('kind','id'))->first():null;
        abort_if($id&&!$row,404);
        $fields=$row?json_decode($row->fields,true):[];
        $revision=$r->validate(['revision'=>'required|integer|min:0'])['revision'];
        if($r->isMethod('delete')){
            abort_unless($row && $r->user()->role==='admin' && !in_array($kind,['settings','seo']),403);
            abort_unless(DB::table('content')->where(compact('id','revision'))->delete(),409);
        }else{
            $rules=[];
            $lists=[];
            foreach(self::fields($module) as $key=>$type){
                $required=in_array($key,['title','slug','category','order','image','summary','shortDescription','fullDescription','email','phone','companyName','whatsappUrl','defaultTitle','defaultDescription','canonicalBaseUrl','quote','authorName','address','location','department','sector','cityCountry','ownerName','slogan','ogImage']);
                $rule=$required?'required':'nullable';
                $keys=in_array($type,['text','list'])?["$key.en","$key.ar"]:[$key];
                foreach($keys as $k){
                    $rules[$k]=match($type){
                        'bool'=>'required|boolean',
                        'slug'=>['required','string','max:120','regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/D',Rule::unique('content','slug')->where('kind',$kind)->ignore($id)],
                        'image'=>[$rule,'string','max:500','regex:~^/images/[\w/.-]+\.(?:png|jpe?g|webp|avif)$~iD','not_regex:~\.\.~'],
                        'link'=>['nullable','string','max:500','regex:~^(?:/(?!/)|https://)[^\s\\\\]*$~D'],
                        'url'=>"$rule|string|url:https|max:500",
                        'phone'=>['required','string','regex:/^\+?[0-9 ()-]{7,25}$/D'],
                        'email'=>'required|email|max:254',
                        'number'=>'required|integer|between:0,9999',
                        'rating'=>'nullable|integer|between:1,5',
                        'date'=>'nullable|date_format:Y-m-d',
                        default=>str_contains($type,',')?"required|in:$type":"$rule|string|max:8000"
                    };
                    if(in_array($type,['list','images'])) $lists[$k]=$type;
                }
            }
            $valid=$r->validate($rules);
            foreach($rules as $key=>$_){
                $value=data_get($valid,$key);
                // Browser checkboxes post "0"/"1". PostgreSQL JSON comparisons need real booleans.
                if((self::fields($module)[$key]??null)==='bool') $value=(bool)$value;
                if(isset($lists[$key])){
                    $value=array_values(array_filter(array_map('trim',explode("\n",$value??''))));
                    if($lists[$key]==='images') validator(['gallery'=>$value],['gallery.*'=>['regex:~^/images/[\w/-]+\.(?:png|jpe?g|webp|avif)$~iD']])->validate();
                }
                data_set($fields,$key,$value);
            }
            $changes=['fields'=>json_encode($fields,JSON_THROW_ON_ERROR),'slug'=>$fields['slug']??null,'updated_at'=>now()];
            if($row){
                abort_unless(DB::table('content')->where(compact('id','revision'))->update($changes+['revision'=>$revision+1]),409);
            }else{
                $id=(string)Str::uuid();
                DB::table('content')->insert($changes+compact('kind','id')+['created_at'=>now()]);
            }
        }
        return $r->expectsJson()?response()->json(['id'=>$id]):redirect('/admin-preview#'.$module)->with('saved',true);
    }
}
