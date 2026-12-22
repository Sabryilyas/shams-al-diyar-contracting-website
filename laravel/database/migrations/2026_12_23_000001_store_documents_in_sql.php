<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\{Crypt,DB,Schema,Storage};

return new class extends Migration {
    public function up(): void
    {
        Schema::create('document_parts', function(Blueprint $table){
            $table->uuid('upload');
            $table->unsignedSmallInteger('sequence');
            $table->primary(['upload','sequence']);
            $table->foreignUuid('attachment_id')->nullable()->constrained('attachments')->cascadeOnDelete();
            $table->index(['attachment_id','sequence']);
            $table->string('owner',64)->nullable();
            $table->timestamp('expires_at')->nullable()->index();
            $table->longText('ciphertext');
        });

        // Import pre-migration local files without deleting the originals.
        DB::table('attachments')->orderBy('id')->each(function($row){
            $encrypted=Storage::disk('local')->get("documents/$row->id");
            if(!$encrypted || !hash_equals($row->checksum,hash('sha256',Crypt::decryptString($encrypted)))){
                throw new RuntimeException('Restore missing or damaged private document before migrating.');
            }
            DB::table('document_parts')->insert(['upload'=>$row->id,'sequence'=>0,
                'attachment_id'=>$row->id,'ciphertext'=>$encrypted]);
        });
    }

    public function down(): void
    {
        if(DB::table('attachments')->exists()){
            throw new RuntimeException('Export the SQL documents before rollback.');
        }
        Schema::dropIfExists('document_parts');
    }
};
