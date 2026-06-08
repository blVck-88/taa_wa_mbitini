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
        Schema::table('users', function (Blueprint $table) {
            $table->string('phone_number')->nullable();
            $table->string('village_or_location')->nullable();
            $table->string('occupation_or_skills')->nullable();
            $table->text('bio')->nullable();
            $table->boolean('is_public')->default(true); // Public in the directory
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'phone_number',
                'village_or_location',
                'occupation_or_skills',
                'bio',
                'is_public'
            ]);
        });
    }
};
