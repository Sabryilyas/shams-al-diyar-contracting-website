<?php
namespace App;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class Site
{
    const PAGES=['home','about','services','projects','industries','quality-safety','careers','request-quote','contact','legal/privacy','legal/terms'];
    const STATUS=['contact'=>['new','responded','archived'],'quotations'=>['new','reviewing','quoted','closed'],'applications'=>['submitted','under_review','shortlisted','archived']];
    const EDIT=['services','projects','vacancies','testimonials','banners','website-content','languages'];
    const SETTINGS=['contact','social','website-content','languages'];
    public static function allowed(string $module): bool
    {
        return match(Auth::user()?->role){
            'admin'=>in_array($module,[...self::EDIT,'overview','enquiries','applications','quotations','contact','social','seo'],true),
            'editor'=>in_array($module,[...self::EDIT,'overview'],true),
            'hr_reviewer'=>in_array($module,['overview','applications','vacancies'],true),
            default=>false
        };
    }
    public static function guard(string $module): void
    {
        abort_unless(self::allowed($module),403);
    }
    public static function content():array
    {
        $data=array_fill_keys(['services','projects','vacancies','banners','testimonials','industries'],[]);
        foreach(DB::table('content')->orderBy('created_at')->get() as $row){
            $v=['id'=>$row->id,'revision'=>$row->revision]+json_decode($row->fields,true);
            if(in_array($row->kind,['settings','seo'])) $data[$row->kind]=$v;
            else $data[$row->kind][]=$v;
        }
        usort($data['services'],fn($a,$b)=>$a['order']<=>$b['order']);
        return $data;
    }
    public static function page(string $lang,string $path='home')
    {
        if($path==='quotation') return redirect("/$lang/request-quote");
        $data=self::content();
        $services=collect($data['services']);
        $published=$services->where('status','published')->values();
        $pending=$services->where('status','pending_approval')->values();
        $groups=$published->groupBy(fn($s)=>$s['category'][$lang]);
        $page=basename($path);
        $item=null;
        if(preg_match('~^(services|projects)/([a-z0-9-]+)$~D',$path,$m)){
            $item=collect($data[$m[1]])->firstWhere('slug',$m[2]);
            abort_unless($item,404);
            $page=$m[1]==='projects'?'project':'detail';
        }else abort_unless(in_array($path,self::PAGES,true),404);
        $settings=$data['settings'];
        $seo=$data['seo'];
        $banner=fn($place)=>collect($data['banners'])->where('active',true)->firstWhere('placement',$place);
        $canonical=rtrim($seo['canonicalBaseUrl'],'/')."/$lang".($path==='home'?'':"/$path");
        return view('site',compact('lang','page','path','item','settings','seo','data','groups','published','pending','banner','canonical'));
    }
}
