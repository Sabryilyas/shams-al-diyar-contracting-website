<?php
require __DIR__.'/staff.php';
if(config('retention.days')>0){
    Illuminate\Support\Facades\Schedule::command('submissions:prune --apply')->daily()->withoutOverlapping();
}

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');
