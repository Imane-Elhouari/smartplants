<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('plants', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('species')->nullable();
            $table->text('description')->nullable();
            $table->string('photo')->nullable();
            $table->string('location')->nullable();
            $table->timestamp('added_at')->nullable();
            $table->unsignedTinyInteger('health_index')->default(100)->comment('0-100');
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');
            $table->timestamps();

            $table->index('owner_id');
            $table->index('health_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('plants');
    }
};
