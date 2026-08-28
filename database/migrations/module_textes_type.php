<?php

/**
 * Module : type des textes et documents.
 */

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('regulatory_texts', function (Blueprint $table) {
            $table->string('type')->default('decret')->after('title');
        });
    }

    public function down(): void
    {
        Schema::table('regulatory_texts', function (Blueprint $table) {
            $table->dropColumn('type');
        });
    }
};
