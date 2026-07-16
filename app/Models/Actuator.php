<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class Actuator extends Model
{
    use HasFactory;

    protected $fillable = [
        'plant_id',
        'actuator_type_id',
        'name',
        'description',
        'state',
        'last_toggled_at',
    ];

    protected $casts = [
        'state' => 'boolean',
        'last_toggled_at' => 'datetime',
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

    public function actuatorType()
    {
        return $this->belongsTo(ActuatorType::class);
    }

    public function logs()
    {
        return $this->hasMany(ActuatorLog::class);
    }
}
