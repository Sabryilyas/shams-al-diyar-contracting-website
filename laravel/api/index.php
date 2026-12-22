<?php
// Vercel has a read-only application bundle. Only disposable framework caches use /tmp.
$runtime=sys_get_temp_dir().'/shams-'.substr(hash('sha256',getenv('VERCEL_DEPLOYMENT_ID')?:__DIR__),0,16);
foreach(['','/views','/cache','/sessions','/logs','/framework','/framework/views','/framework/cache','/framework/sessions'] as $dir){
    if(!is_dir($runtime.$dir) && !mkdir($runtime.$dir,0700,true) && !is_dir($runtime.$dir)){
        throw new RuntimeException('Cannot initialize Laravel cache.');
    }
}
foreach([
    'APP_ENV'=>'production','APP_DEBUG'=>'false','LOG_CHANNEL'=>'stderr',
    'APP_CONFIG_CACHE'=>"$runtime/config.php",'APP_EVENTS_CACHE'=>"$runtime/events.php",
    'APP_PACKAGES_CACHE'=>"$runtime/packages.php",'APP_ROUTES_CACHE'=>"$runtime/routes.php",
    'APP_SERVICES_CACHE'=>"$runtime/services.php",'VIEW_COMPILED_PATH'=>"$runtime/views",
    'LARAVEL_STORAGE_PATH'=>$runtime,'SESSION_SECURE_COOKIE'=>'true','SESSION_ENCRYPT'=>'true',
    'SESSION_DRIVER'=>'database','CACHE_STORE'=>'database','QUEUE_CONNECTION'=>'database',
    'DB_CONNECTION'=>'pgsql','DB_SSLMODE'=>'require','SHAMS_SERVERLESS'=>'true',
] as $name=>$value){
    putenv("$name=$value");
    $_ENV[$name]=$_SERVER[$name]=$value;
}
$dbUrl=getenv('DB_URL')?:getenv('DATABASE_URL');
if(!getenv('APP_KEY') || !$dbUrl || !preg_match('~^postgres(ql)?://~',$dbUrl)){
    http_response_code(503);
    exit('Database and application configuration required.');
}
$_SERVER['HTTPS']='on';
$_SERVER['SERVER_PORT']=443;
$_SERVER['SCRIPT_NAME']='/index.php';
$_SERVER['PHP_SELF']='/index.php';
require __DIR__.'/../public/index.php';
