<?php
use App\Http\Controllers\{ContentController,SubmissionController,DocumentController,GoogleAuthController};
use App\Site;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{Auth,DB,Route};

Route::get('/', fn()=>redirect('/'.Site::content()['settings']['defaultLocale']));
Route::get('/api/maintenance',App\Http\Controllers\MaintenanceController::class);
Route::get('/sitemap.xml',function(){
    $data=Site::content();
    $urls=[];
    foreach(['en','ar'] as $lang){
        $paths=Site::PAGES;
        foreach(['services','projects'] as $section) foreach($data[$section] as $v) $paths[]="$section/".$v['slug'];
        foreach($paths as $path) $urls[]=rtrim($data['seo']['canonicalBaseUrl'],'/')."/$lang".($path==='home'?'':"/$path");
    }
    return response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'.implode('',array_map(fn($u)=>'<url><loc>'.e($u).'</loc></url>',$urls)).'</urlset>',200,['Content-Type'=>'application/xml']);
});
Route::get('/admin-preview/login',fn()=>Auth::check()?redirect('/admin-preview'):view('login'))->name('login');
Route::get('/api/auth/google',[GoogleAuthController::class,'redirect'])->middleware('throttle:10,1,login');
Route::get('/admin-preview/auth/callback',[GoogleAuthController::class,'callback']);
Route::post('/api/auth/google/token',[GoogleAuthController::class,'token'])->middleware('throttle:10,1,login');
Route::post('/api/auth/signin',function(Request $r){
    $credentials=$r->validate(['email'=>'required|string|email|max:254','password'=>'required|string|max:255']);
    $credentials['email']=strtolower($credentials['email']);
    if(!Auth::attempt($credentials+['role'=>['admin','editor','hr_reviewer']])){
        throw Illuminate\Validation\ValidationException::withMessages(['email'=>'Invalid sign-in details.']);
    }
    $r->session()->regenerate();
    return $r->expectsJson()?response()->noContent():redirect('/admin-preview');
})->middleware('throttle:5,1,login');
Route::post('/api/submissions/{kind}',[SubmissionController::class,'store'])->whereIn('kind',array_keys(Site::STATUS))->middleware('throttle:8,1,forms');
Route::post('/api/document-parts',[DocumentController::class,'stage'])->middleware('throttle:60,1,parts');
Route::middleware(['auth','auth.session'])->group(function(){
    Route::post('/api/auth/signout',function(Request $r){
        Auth::logout();
        $r->session()->invalidate();
        $r->session()->regenerateToken();
        return redirect('/admin-preview/login');
    });
    Route::get('/api/auth/session',fn(Request $r)=>response()->json($r->user()->only(['name','role','email']))->header('Cache-Control','no-store'));
    Route::get('/admin-preview',function(Request $r){
        Site::guard('overview');
        $data=Site::content();
        $modules=array_values(array_filter(['overview',...Site::EDIT,'enquiries','applications','quotations','contact','social','seo'],[Site::class,'allowed']));
        $inbox=[];
        foreach(Site::STATUS as $kind=>$states){
            $name=$kind==='contact'?'enquiries':$kind;
            if(in_array($name,$modules)) $inbox[$name]=SubmissionController::records($kind);
        }
        return response()->view('admin.shell',compact('modules','data','inbox'))->header('Cache-Control','private, no-store')->header('X-Robots-Tag','noindex');
    });
    Route::get('/api/submissions/{kind}',fn(string $kind)=>response()->json(SubmissionController::records($kind))->header('Cache-Control','private, no-store'))->whereIn('kind',array_keys(Site::STATUS));
    Route::patch('/api/submissions/{kind}/{id}',[SubmissionController::class,'update'])->whereIn('kind',array_keys(Site::STATUS))->whereUuid('id');
    Route::get('/api/storage/{id}',[SubmissionController::class,'download'])->whereUuid('id')->middleware('signed')->name('download');
    Route::get('/api/cms/{module}',function(string $module){
        Site::guard($module);
        ContentController::fields($module);
        return response()->json(Site::content()[in_array($module,Site::SETTINGS)?'settings':$module]);
    });
    Route::match(['post','put','delete'],'/api/cms/{module}/{id?}',[ContentController::class,'save']);
});
Route::get('/{lang}/{path?}',fn(string $lang,string $path='home')=>Site::page($lang,$path))
    ->where(['lang'=>'en|ar','path'=>'.+']);
