<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class Sensor extends Model
{
    use HasFactory;

    protected $fillable = [
        'plant_id',
        'sensor_type_id',
        'name',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    // Scopes for pool management
    public function scopeAvailable(Builder $query): Builder
    {
        return $query->whereNull('plant_id');
    }

    public function scopeAssigned(Builder $query): Builder
    {
        return $query->whereNotNull('plant_id');
    }

    public function plant()
    {
        return $this->belongsTo(Plant::class);
    }

    public function sensorType()
    {
        return $this->belongsTo(SensorType::class);
    }

    public function readings()
    {
        return $this->hasMany(SensorReading::class);
    }

    public function alertThreshold()
    {
        return $this->hasOne(AlertThreshold::class);
    }
}
