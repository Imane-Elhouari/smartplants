<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('automatic_rules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('plant_id')->constrained()->onDelete('cascade');
            $table->foreignId('sensor_id')->constrained()->onDelete('cascade');
            $table->foreignId('actuator_id')->constrained()->onDelete('cascade');
            $table->enum('condition_operator', ['lt', 'gt', 'lte', 'gte'])->default('lt');
            $table->decimal('threshold_value', 10, 2);
            $table->boolean('target_state')->default(true)->comment('State to set the actuator to when condition is met');
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['plant_id', 'is_active']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('automatic_rules');
    }
};
