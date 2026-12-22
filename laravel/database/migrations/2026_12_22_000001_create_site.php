<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', fn(Blueprint $t) => $t->string('role')->default('disabled'));
        Schema::create('content', function(Blueprint $t){
            $t->string('id')->primary();
            $t->string('kind')->index();
            $t->string('slug')->nullable();
            $t->unique(['kind','slug']);
            $t->json('fields');
            $t->integer('revision')->default(1);
            $t->timestamps();
        });
        Schema::create('submissions', function(Blueprint $t){
            $t->uuid('id')->primary();
            $t->string('reference')->unique();
            $t->string('kind')->index();
            $t->string('status')->index();
            $t->longText('payload');
            $t->timestamps();
        });
        Schema::create('attachments', function(Blueprint $t){
            $t->uuid('id')->primary();
            $t->foreignUuid('submission_id')->constrained()->cascadeOnDelete();
            $t->text('filename');
            $t->string('checksum');
            $t->integer('bytes');
        });
        foreach(json_decode(file_get_contents(database_path('site.json')),true,512,JSON_THROW_ON_ERROR) as $kind=>$values){
            foreach(in_array($kind,['settings','seo'])?[$values]:$values as $v){
                $id=$v['id']??$kind;
                unset($v['id'],$v['showDemoBanner']);
                DB::table('content')->insert(['kind'=>$kind,'id'=>$id,'slug'=>$v['slug']??null,
                    'fields'=>json_encode($v,JSON_THROW_ON_ERROR),'created_at'=>now(),'updated_at'=>now()]);
            }
        }
    }
    public function down(): void
    {
        foreach(['attachments','submissions','content'] as $table) Schema::dropIfExists($table);
        Schema::table('users',fn(Blueprint $t)=>$t->dropColumn('role'));
    }
};
