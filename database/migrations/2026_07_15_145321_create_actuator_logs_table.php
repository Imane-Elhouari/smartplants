<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('actuator_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('actuator_id')->constrained()->onDelete('cascade');
            $table->boolean('previous_state');
            $table->boolean('new_state');
            $table->enum('triggered_by', ['manual', 'automatic'])->default('manual');
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamps();

            $table->index(['actuator_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('actuator_logs');
    }
};
