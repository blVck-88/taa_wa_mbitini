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
        Schema::table('pages', function (Blueprint $table) {
            $table->boolean('allow_comments')->default(true);
            $table->boolean('allow_reactions')->default(true);
        });

        Schema::table('posts', function (Blueprint $table) {
            $table->boolean('allow_comments')->default(true);
            $table->boolean('allow_reactions')->default(true);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pages', function (Blueprint $table) {
            $table->dropColumn(['allow_comments', 'allow_reactions']);
        });

        Schema::table('posts', function (Blueprint $table) {
            $table->dropColumn(['allow_comments', 'allow_reactions']);
        });
    }
};
