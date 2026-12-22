<?php
namespace App\Jobs;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\{DB,Crypt,Mail};

class NotifyDesk implements ShouldQueue
{
    use Queueable;
    public int $tries=4;
    public array $backoff=[60,300,1800];
    public function __construct(public string $id, public bool $confirmation){}
    public function handle():void
    {
        $row=DB::table('submissions')->find($this->id);
        if(!$row) return;
        $data=Crypt::decrypt($row->payload);
        $ar=$data['locale']==='ar';
        $label=match($row->kind){
            'contact'=>$ar?'استفسار':'Contact enquiry',
            'applications'=>$ar?'طلب توظيف':'Job application',
            'quotations'=>$ar?'طلب عرض سعر':'Quotation request'
        };
        $subject="$label · $row->reference";
        if($this->confirmation){
            $to=$data['email'];
            $message=$ar?'شكراً لتواصلك مع شمس الديار للمقاولات. تم استلام طلبك.':'Thank you for contacting Shams Al Diyar Contracting. We received your submission.';
        }else{
            $to=config('mail.desk');
            $module=$row->kind==='contact'?'enquiries':$row->kind;
            $message=($ar?'طلب جديد للمراجعة':'New submission for review')."\n";
            $message.=$data['vacancyTitle']??$data['projectLocation']??$data['subject'];
            if(isset($data['serviceIds'])) $message.="\n".implode(', ',$data['serviceIds']);
            $message.="\n".rtrim(config('app.url'),'/')."/admin-preview#$module";
        }
        if(!filter_var($to,FILTER_VALIDATE_EMAIL)) throw new \RuntimeException('Configure MAIL_DESK');
        Mail::raw("$subject\n$message",fn($mail)=>$mail->to($to)->subject($subject));
    }
}
