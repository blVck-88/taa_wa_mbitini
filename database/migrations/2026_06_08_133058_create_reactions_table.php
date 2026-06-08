<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reactions', function (Blueprint $table) {
            $table->id();
            $table->morphs('reactionable'); // adds reactionable_id and reactionable_type
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('type'); // 'like', 'heart', 'clap'
            $table->timestamps();

            // A user can only react once per item
            $table->unique(['user_id', 'reactionable_id', 'reactionable_type']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reactions');
    }
};
