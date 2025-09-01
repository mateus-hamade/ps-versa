<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('declarations', function (Blueprint $table) {
            $table->id();
            $table->enum('type', ['DO', 'DNV']);
            $table->integer('number')->unique();
            $table->enum('status', ["used", "unused", "canceled"])->default('unused');
            $table->date('delivery_date');
            $table->date('return_date')->nullable();
            $table->foreignId('institution_id')->constrained()->cascadeOnDelete();
            $table->foreignId('created_by')->constrained('users')->cascadeOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists('declarations');
    }
};