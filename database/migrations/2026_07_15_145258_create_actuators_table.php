<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('actuators', function (Blueprint $table) {
            $table->id();
            $table->foreignId('plant_id')->constrained()->onDelete('cascade');
            $table->foreignId('actuator_type_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->text('description')->nullable();
            $table->boolean('state')->default(false)->comment('false=off, true=on');
            $table->timestamp('last_toggled_at')->nullable();
            $table->timestamps();

            $table->index(['plant_id', 'state']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('actuators');
    }
};
