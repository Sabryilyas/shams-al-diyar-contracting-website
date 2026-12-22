<?php
// Real HTTP, separate SQL database, ephemeral key, no external mail or fixtures.
use Illuminate\Http\Request as LaravelRequest;
use Illuminate\Support\Facades\{Auth,DB,Http,Mail,Storage,Crypt};
use App\Models\User;

chdir(dirname(__DIR__));
require 'vendor/autoload.php';
if(is_file('bootstrap/cache/config.php')) exit("Clear cached configuration before integration testing.\n");
$tmp=tempnam(sys_get_temp_dir(),'shams');
$sock=stream_socket_server('tcp://127.0.0.1:0');
$address=stream_socket_get_name($sock,false);
fclose($sock);
$base='http://'.$address;
foreach(['DB_CONNECTION'=>'sqlite','DB_DATABASE'=>$tmp,'DB_URL'=>'','APP_KEY'=>'base64:'.base64_encode(random_bytes(32)),
    'APP_ENV'=>'local','APP_DEBUG'=>'false','APP_URL'=>$base,'SESSION_DRIVER'=>'database','SESSION_SECURE_COOKIE'=>'false',
    'MAIL_MAILER'=>'array','MAIL_DESK'=>'desk@example.test','QUEUE_CONNECTION'=>'database','CACHE_STORE'=>'database',
    'BCRYPT_ROUNDS'=>'5','CRON_SECRET'=>bin2hex(random_bytes(24)),'SHAMS_PRIVATE'=>$tmp.'-files',
    'SUPABASE_URL'=>'https://example-project.supabase.co','SUPABASE_PUBLISHABLE_KEY'=>'test-publishable-key',
    'SUPABASE_SECRET_KEY'=>'test-secret-key','ADMIN_GOOGLE_EMAILS'=>'google-admin@example.test'] as $k=>$v) {
    putenv("$k=$v"); $_ENV[$k]=$_SERVER[$k]=$v;
}
$app=require 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
function check($ok,$what){
    if(!$ok) throw new RuntimeException($what);
}
check(DB::connection()->getDatabaseName()===$tmp && config('mail.default')==='array' && config('filesystems.disks.local.root')===$tmp.'-files','Isolation guard');
Illuminate\Support\Facades\Artisan::call('migrate',['--force'=>true]);
$pass=bin2hex(random_bytes(20));
foreach(['admin','editor','hr_reviewer'] as $role){
    $u=new User(['email'=>$role.'@example.test','name'=>$role,'password'=>$pass]);
    $u->role=$role;
    $u->save();
}
$disabledUser=new User(['email'=>'disabled@example.test','name'=>'disabled','password'=>$pass]);
$disabledUser->role='disabled';
$disabledUser->save();
Illuminate\Support\Facades\Artisan::call('staff:set',['email'=>'google-staff@example.test','role'=>'hr_reviewer','--google'=>true]);
check(User::where('email','google-staff@example.test')->where('role','hr_reviewer')->exists(),'staff:set --google');
$log=$tmp.'.log';
$process=proc_open([PHP_BINARY,'-d','upload_max_filesize=10M','-d','post_max_size=110M','-S',$address,'-t','public'],[1=>['file',$log,'a'],2=>['file',$log,'a']],$pipes);
$curl=curl_init();
curl_setopt_array($curl,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_COOKIEFILE=>'',CURLOPT_TIMEOUT=>20,CURLOPT_PROXY=>'']);
$csrf='';
function requestLocal($path,$status=200,$body=null,$verb='GET',$extra=[]){
    global $base,$curl,$csrf;
    $headers=$body===null?[]:['Accept: application/json','X-CSRF-TOKEN: '.$csrf];
    if($body!==null)curl_setopt($curl,CURLOPT_POSTFIELDS,$body);
    else curl_setopt($curl,CURLOPT_HTTPGET,true);
    curl_setopt_array($curl,[CURLOPT_HTTPHEADER=>array_merge($headers,$extra),CURLOPT_CUSTOMREQUEST=>$verb,CURLOPT_URL=>$base.$path]);
    $result=curl_exec($curl);
    $code=curl_getinfo($curl,CURLINFO_HTTP_CODE);
    check($code===$status,"$verb $path: $code expected $status ".substr((string)$result,0,200));
    if(preg_match('/name="_token" value="([^"]+)"/',$result,$m))$csrf=$m[1];
    check(!str_contains($result,'@endif') && !str_contains($result,'@include('),"Blade directives in $path");
    return $result;
}
try{
    usleep(600000);
    requestLocal('/',302);
    requestLocal('/admin-preview',302);
    requestLocal('/api/submissions/contact',401);
    requestLocal('/api/maintenance',403);
    requestLocal('/api/maintenance',204,null,'GET',['Authorization: Bearer '.getenv('CRON_SECRET')]);
    foreach(['en','ar'] as $lang){
        requestLocal("/$lang/quotation",302);
        foreach(App\Site::PAGES as $page){
            $html=requestLocal("/$lang".($page==='home'?'':"/$page"));
            check(str_contains($html,'<h1')&&!str_contains($html,'BODY_SLOT'),$page);
            preg_match_all('~<img [^>]*src="(/images/[^"]+)"~',$html,$images);
            foreach($images[1] as $image)check(is_file('public'.$image),$image);
        }
        foreach(App\Site::content()['services'] as $v)requestLocal("/$lang/services/".$v['slug']);
    }
    requestLocal('/en/services/unknown',404);
    requestLocal('/sitemap.xml');
    echo "Bilingual pages, images, details, redirects, sitemap and 404 passed.\n";
    $contact=['name'=>'Local Tester','message'=>'This is a test enquiry','subject'=>'Local','locale'=>'en','consent'=>'on','email'=>'local@example.test'];
    $token=$csrf;$csrf='';
    requestLocal('/api/submissions/contact',419,$contact,'POST');
    $csrf=$token;
    requestLocal('/api/submissions/contact',422,[],'POST');
    requestLocal('/api/submissions/contact',201,$contact,'POST');
    $doc=$tmp.'.pdf';
    file_put_contents($doc,str_repeat('invalid',256));
    $cv=['applicantName'=>'Test Person','vacancyTitle'=>'General CV','yearsExperience'=>'2','currentLocation'=>'Doha','phone'=>'+974 1234 5678','files[0]'=>new CURLFile($doc,'application/pdf','cv.pdf')]+$contact;
    requestLocal('/api/submissions/applications',422,$cv,'POST');
    file_put_contents($doc,"%PDF-1.7\n".str_repeat(' ',1500)."\n%%EOF");
    requestLocal('/api/submissions/applications',201,$cv,'POST');
    $quote=['locale'=>'ar','clientName'=>'Local Client','contactPerson'=>'Manager','scopeDetails'=>'A very detailed project description','projectLocation'=>'Doha','serviceIds[0]'=>'invalid']+$cv;
    requestLocal('/api/submissions/quotations',422,$quote,'POST');
    $quote['serviceIds[0]']='srv-building-construction';
    unset($quote['files[0]']);
    $upload=(string)Illuminate\Support\Str::uuid();
    $large="%PDF-1.7\n".str_repeat('a',5*1024*1024)."\n%%EOF";
    $chunks=str_split($large,2097152);
    foreach($chunks as $i=>$piece){
        $json=json_encode(['upload'=>$upload,'sequence'=>$i,'data'=>base64_encode($piece)]);
        requestLocal('/api/document-parts',204,$json,'POST',['Content-Type: application/json']);
    }
    $quote+=['uploads[0][upload]'=>$upload,'uploads[0][name]'=>'drawing.pdf','uploads[0][parts]'=>'3','uploads[0][bytes]'=>strlen($large)];
    requestLocal('/api/submissions/quotations',201,$quote,'POST');
    requestLocal('/api/submissions/quotations',422,$quote,'POST');
    check(DB::table('document_parts')->whereNotNull('attachment_id')->count()===4,'encrypted SQL parts');
    check(DB::table('submissions')->count()===3 && !str_contains(DB::table('submissions')->first()->payload,'local@example.test'),'persistence');
    check(DB::table('jobs')->count()===5,'outbox');
    foreach(DB::table('jobs')->get() as $job) unserialize(json_decode($job->payload)->data->command)->handle();
    check(Mail::mailer()->getSymfonyTransport()->messages()->count()===5,'mail');
    echo "CSRF, validation, upload rejection, three encrypted submissions, five queued messages and in-memory mail passed.\n";
    foreach(['hr_reviewer','editor','admin'] as $role){
        requestLocal('/admin-preview/login');
        if($role==='admin')requestLocal('/api/auth/signin',422,['email'=>'admin@example.test','password'=>'incorrect'],'POST');
        requestLocal('/api/auth/signin',204,['email'=>"$role@example.test",'password'=>$pass],'POST');
        $dashboard=requestLocal('/admin-preview');
        check(str_contains($dashboard,'local@example.test')===($role!=='editor'),'PII scope');
        requestLocal('/api/submissions/contact',$role==='admin'?200:403,[]);
        requestLocal('/api/cms/services',$role==='hr_reviewer'?403:200,[]);
        if($role==='hr_reviewer'){
            $rows=json_decode(requestLocal('/api/submissions/applications'),true);
            $url=substr($rows['data'][0]['files'][0]['url'],strlen($base));
            check(requestLocal($url)===file_get_contents($doc),'download');
            requestLocal($url.'x',403);
            requestLocal('/api/submissions/applications/'.$rows['data'][0]['id'],204,['status'=>'shortlisted'],'PATCH');
        }
        if($role==='editor'){
            requestLocal($url,403);
            $update=['revision'=>'1','defaultLocale'=>'ar'];
            requestLocal('/api/cms/languages',200,$update,'POST');
            requestLocal('/api/cms/languages',409,$update,'POST');
            requestLocal('/api/cms/seo',403,$update,'POST');
            requestLocal('/api/cms/services/srv-building-construction',403,['revision'=>'1'],'DELETE');
        }
        if($role==='admin'){
            $rows=json_decode(requestLocal('/api/submissions/quotations'),true);
            $link=substr($rows['data'][0]['files'][0]['url'],strlen($base));
            $recovered='';
            foreach($chunks as $i=>$piece){
                $part=json_decode(requestLocal($link,200,null,'GET',["X-Document-Part: $i"]),true);
                $recovered.=base64_decode($part['data']);
            }
            check($large===$recovered,'chunked SQL download');
            requestLocal($link,416,null,'GET',['X-Document-Part: 3']);
            $post=['revision'=>'0','title[en]'=>'Local title','title[ar]'=>'عنوان','placement'=>'top_announcement','variant'=>'navy','active'=>'1'];
            requestLocal('/api/cms/banners',422,$post+['ctaHref'=>'javascript:alert(1)'],'POST');
            $id=json_decode(requestLocal('/api/cms/banners',200,$post,'POST'))->id;
            check(str_contains(requestLocal('/en'),'Local title'),'published content');
            requestLocal("/api/cms/banners/$id",200,['revision'=>'1'],'DELETE');
            $common=['revision'=>'0','title[en]'=>'Test project','title[ar]'=>'مشروع','location[en]'=>'Doha','location[ar]'=>'الدوحة',
                'summary[en]'=>'Project details','summary[ar]'=>'تفاصيل','slug'=>'test-project'];
            $project=$common+['category[en]'=>'Commercial','category[ar]'=>'تجاري','sector'=>'commercial','status'=>'completed',
                'image'=>'/images/hero/hero-construction-site.jpg','isCaseStudy'=>'1','featured'=>'1'];
            requestLocal('/api/cms/projects',200,$project,'POST');
            requestLocal('/api/cms/projects',422,$project,'POST');
            check(str_contains(requestLocal('/en/projects/test-project'),'Project details'),'project detail');
            check(str_contains(requestLocal('/ar/projects'),'مشروع'),'Arabic project card');
            $job=$common+['department[en]'=>'Sales','department[ar]'=>'مبيعات','employmentType'=>'contract','isOpen'=>'1'];
            requestLocal('/api/cms/vacancies',200,$job,'POST');
            check(DB::table('content')->where('kind','vacancies')->where('fields->isOpen',true)->exists(),'open vacancy JSON boolean');
            check(str_contains(requestLocal('/en/careers'),'Test project'),'live vacancy');
            requestLocal('/api/cms/website-content',200,['revision'=>'2','contentOverrides[heroHeadline][en]'=>'New & improved'],'POST');
            check(str_contains(requestLocal('/en'),'New &amp; improved'),'escaped CMS headline');
            requestLocal('/api/cms/social',422,['revision'=>'3','socialLinks[x]'=>'javascript:alert(1)'],'POST');
            $services=json_decode(requestLocal('/api/cms/services'),true);
            $service=$services[0];
            $service['title']['en']='Changed service';
            foreach(['deliverables','specifications'] as $field)foreach(['en','ar'] as $locale){
                $service[$field][$locale]=implode("\n",$service[$field][$locale]??[]);
            }
            $service['featured']=(int)($service['featured']??false);
            $fields=[];
            foreach($service as $key=>$val){
                if(is_array($val))foreach($val as $lang=>$value)$fields[$key.'['.$lang.']']=$value;
                else $fields[$key]=$val;
            }
            requestLocal('/api/cms/services/'.$service['id'],200,$fields,'POST');
            check(str_contains(requestLocal('/en/services/'.$service['slug']),'Changed service'),'service update');
            requestLocal('/admin-preview');
        }
        requestLocal('/api/auth/signout',302,[],'POST');
        requestLocal('/admin-preview',302);
    }
    config(['retention.days'=>30]);
    DB::table('submissions')->where('kind','applications')->update(['status'=>'archived','updated_at'=>now()->subDays(31)]);
    Illuminate\Support\Facades\Artisan::call('submissions:prune');
    check(DB::table('attachments')->count()===2,'dry run');
    Illuminate\Support\Facades\Artisan::call('submissions:prune',['--apply'=>true]);
    check(DB::table('attachments')->count()===1 && DB::table('document_parts')->count()===3,'SQL retention cleanup');
    echo "All three roles, protected downloads, status updates, CMS, revision conflicts, sign-out and retention passed.\n";

    $loginHtml=requestLocal('/admin-preview/login');
    check(str_contains($loginHtml,'/api/auth/google') && str_contains($loginHtml,'Continue with Google'),'Google OAuth button on login page');
    requestLocal('/api/auth/google',302);
    $googleRedirect=curl_getinfo($curl,CURLINFO_REDIRECT_URL);
    check(str_starts_with((string)$googleRedirect,'https://example-project.supabase.co/auth/v1/authorize')
        && str_contains((string)$googleRedirect,'provider=google')
        && str_contains((string)$googleRedirect,'code_challenge=')
        && str_contains((string)$googleRedirect,'code_challenge_method=s256'),'Google OAuth PKCE redirect');
    $callbackHtml=requestLocal('/admin-preview/auth/callback',200);
    check(str_contains($callbackHtml,'/auth-callback.js') && str_contains($callbackHtml,'callback-status'),'Google OAuth fragment callback view');
    requestLocal('/admin-preview/auth/callback?error=access_denied&error_description=User+denied',302);
    requestLocal('/api/auth/google/token',422,json_encode([]),'POST',['Content-Type: application/json']);

    Http::fake([
        'https://example-project.supabase.co/auth/v1/token*' => Http::response(['access_token'=>'fake-pkce-access-token','token_type'=>'bearer'],200),
        'https://example-project.supabase.co/auth/v1/user' => function($httpRequest){
            return match($httpRequest->header('Authorization')[0] ?? ''){
                'Bearer fake-pkce-access-token' => Http::response([
                    'id'=>'sub-admin','email'=>'google-admin@example.test','email_confirmed_at'=>'2026-01-01T00:00:00Z',
                    'app_metadata'=>['provider'=>'google','providers'=>['google']],
                    'user_metadata'=>['email_verified'=>true,'full_name'=>'Google Admin'],
                ],200),
                'Bearer fake-editor-token' => Http::response([
                    'id'=>'sub-editor','email'=>'editor@example.test','email_confirmed_at'=>'2026-01-01T00:00:00Z',
                    'app_metadata'=>['provider'=>'google','providers'=>['google']],
                ],200),
                'Bearer fake-disabled-token' => Http::response([
                    'id'=>'sub-disabled','email'=>'disabled@example.test','email_confirmed_at'=>'2026-01-01T00:00:00Z',
                    'app_metadata'=>['provider'=>'google','providers'=>['google']],
                ],200),
                'Bearer fake-unauth-token' => Http::response([
                    'id'=>'sub-unauth','email'=>'stranger@example.test','email_confirmed_at'=>'2026-01-01T00:00:00Z',
                    'app_metadata'=>['provider'=>'google','providers'=>['google']],
                ],200),
                'Bearer fake-unverified-token' => Http::response([
                    'id'=>'sub-unverified','email'=>'google-admin@example.test',
                    'app_metadata'=>['provider'=>'google','providers'=>['google']],
                    'user_metadata'=>['email_verified'=>false],
                ],200),
                default => Http::response(['message'=>'Invalid JWT'],401),
            };
        },
    ]);

    $kernel=$app->make(Illuminate\Contracts\Http\Kernel::class);
    $dispatch=function(string $uri,string $method='GET',array $data=[],array $cookies=[],array $headers=[])use($kernel){
        $server=['HTTP_HOST'=>'127.0.0.1:8000','REMOTE_ADDR'=>'127.0.0.2'];
        foreach($headers as $name=>$val) $server['HTTP_'.strtoupper(str_replace('-','_',$name))]=$val;
        $req=LaravelRequest::create($uri,$method,$data,$cookies,[],$server);
        $res=$kernel->handle($req);
        $kernel->terminate($req,$res);
        $nextCookies=$cookies;
        foreach($res->headers->getCookies() as $cookie) $nextCookies[$cookie->getName()]=$cookie->getValue();
        return [$res,$nextCookies];
    };

    [$oauthStart,$oauthCookies]=$dispatch('/api/auth/google');
    check($oauthStart->getStatusCode()===302,'In-process Google OAuth start');
    [$pkceRes]=$dispatch('/admin-preview/auth/callback?code=test-pkce-code','GET',[],$oauthCookies);
    check($pkceRes->getStatusCode()===302 && str_ends_with((string)$pkceRes->headers->get('Location'),'/admin-preview'),'PKCE callback login redirect');
    check(User::where('email','google-admin@example.test')->where('role','admin')->whereNotNull('email_verified_at')->exists(),'Admin auto-provisioning via ADMIN_GOOGLE_EMAILS');
    check(Auth::check() && Auth::user()->email==='google-admin@example.test','Admin authenticated after PKCE callback');
    Auth::logout();

    [$cbRes,$cbCookies]=$dispatch('/admin-preview/auth/callback');
    check(preg_match('/name="_token" value="([^"]+)"/',(string)$cbRes->getContent(),$tokenMatch)===1,'Callback CSRF token');
    $cbCsrf=$tokenMatch[1];

    [$editorRes]=$dispatch('/api/auth/google/token','POST',['access_token'=>'fake-editor-token'],$cbCookies,['Accept'=>'application/json','X-CSRF-TOKEN'=>$cbCsrf]);
    check($editorRes->getStatusCode()===200 && json_decode((string)$editorRes->getContent(),true)['redirect']==='/admin-preview','Token login for active editor');
    check(Auth::check() && Auth::user()->email==='editor@example.test','Editor authenticated via Google token');
    Auth::logout();

    foreach(['fake-disabled-token','fake-unauth-token','fake-unverified-token','bad-token'] as $badToken){
        [$failRes]=$dispatch('/api/auth/google/token','POST',['access_token'=>$badToken],$cbCookies,['Accept'=>'application/json','X-CSRF-TOKEN'=>$cbCsrf]);
        check($failRes->getStatusCode()===422 && !Auth::check(),"Rejected unauthorized/invalid token: $badToken");
    }
    echo "Google OAuth PKCE redirect, callback exchange, token verification and strict authorization passed.\n";
}catch(Throwable $failure){
    fwrite(STDERR,$failure->getMessage()."\n");
}finally{
    proc_terminate($process);
    proc_close($process);
    unset($curl);
    Storage::disk('local')->deleteDirectory('documents');
    DB::disconnect();
    foreach([$tmp,$log,$tmp.'.pdf',$tmp.'-wal',$tmp.'-shm'] as $f)if(is_file($f))unlink($f);
    if(is_dir($tmp.'-files'))rmdir($tmp.'-files');
}
exit(isset($failure)?1:0);
