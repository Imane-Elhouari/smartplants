<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AutomaticRule extends Model
{
    use HasFactory;

    protected $fillable = [
        'plant_id',
        'sensor_id',
        'actuator_id',
        'condition_operator',
        'threshold_value',
        'target_state',
        'is_active',
    ];

    protected $casts = [
        'threshold_value' => 'decimal:2',
        'target_state' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function plant()
    {
        return $this->belongsTo(Plant::class);
    }

    public function sensor()
    {
        return $this->belongsTo(Sensor::class);
    }

    public function actuator()
    {
        return $this->belongsTo(Actuator::class);
    }
}
