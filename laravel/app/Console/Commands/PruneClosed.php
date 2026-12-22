<?php
namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class PruneClosed extends Command
{
    protected $signature='submissions:prune {--apply}';
    protected $description='Preview expired archived or closed records, or remove them under the configured retention policy';

    public function handle():int
    {
        $days=config('retention.days');
        if($days<1){
            $this->info('Retention cleanup is disabled.');
            return self::SUCCESS;
        }
        $expired=DB::table('submissions')->whereIn('status',['archived','closed'])
            ->where('updated_at','<',now()->subDays($days));
        $this->info($expired->count().' records eligible');
        if(!$this->option('apply'))return self::SUCCESS;
        $expired->chunkById(50,function($rows)use($expired){
            foreach($rows as $row){
                // Both attachment metadata and encrypted bytes cascade in SQL.
                (clone $expired)->where('id',$row->id)->delete();
            }
        });
        return self::SUCCESS;
    }
}
