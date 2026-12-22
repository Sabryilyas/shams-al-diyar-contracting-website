<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Queue\WorkerOptions;
use Illuminate\Support\Facades\{Artisan,DB};

class MaintenanceController
{
    public static function deliver(int $limit): void
    {
        if(!config('mail.desk') || in_array(config('mail.default'),['array','log'])) return;
        $options=new WorkerOptions(sleep:0,maxTries:4);
        $end=microtime(true)+24;
        for($i=0;$i<$limit && microtime(true)<$end;$i++){
            if(!DB::table('jobs')->where('queue','default')->where('available_at','<=',time())->exists())break;
            app('queue.worker')->runNextJob('database','default',$options);
        }
    }

    public function __invoke(Request $request)
    {
        $secret=config('serverless.cron_secret');
        abort_unless(is_string($secret) && strlen($secret)>=32 && hash_equals($secret,(string)$request->bearerToken()),403);
        DB::table('document_parts')->where('expires_at','<',now())->delete();
        if(config('retention.days')>0) Artisan::call('submissions:prune',['--apply'=>true]);
        self::deliver(12);
        return response()->noContent();
    }
}
