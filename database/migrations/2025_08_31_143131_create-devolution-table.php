<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create("devolutions", function (Blueprint $table) {
            $table->id();
            $table->foreignId("distribution_id")->constrained("distributions");
            $table->foreignId("declaration_id")->constrained("declarations");
            $table->enum("status", ["used", "unused", "canceled"])->default("unused");
            $table->date("return_date");
            $table->timestamps();
        });
    }

    public function down(): void {
        Schema::dropIfExists("devolutions");
    }
};
