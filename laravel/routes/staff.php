<?php
use Illuminate\Support\Facades\{Artisan,DB,Hash};
use App\Models\User;

Artisan::command('staff:set {email} {role} {--google : Provision a Google-only staff user without prompting for a password}', function(){
    $email=strtolower($this->argument('email'));
    $role=$this->argument('role');
    validator(compact('email','role'),['email'=>'required|email|max:254','role'=>'required|in:admin,editor,hr_reviewer,disabled'])->validate();
    $user=User::firstOrNew(compact('email'));
    if($role==='disabled' && !$user->exists) return 1;
    if($role!=='disabled'){
        if($this->option('google')){
            $user->password=Hash::make(base64_encode(random_bytes(48)));
        }else{
            $password=$this->secret('New password (14 to 72 bytes)',false);
            if(strlen($password)<14 || strlen($password)>72 || $password!==$this->secret('Confirm password',false)){
                $this->error('Password length or confirmation invalid.');
                return 1;
            }
            $user->password=$password;
        }
    }
    $user->role=$role;
    $user->name=$user->name?:$email;
    DB::transaction(function()use($user){
        $user->save();
        DB::table('sessions')->where('user_id',$user->id)->delete();
    });
    $this->info('Account updated and previous sessions revoked.');
});
