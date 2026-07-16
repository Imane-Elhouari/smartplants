<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Plant extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'species',
        'description',
        'photo',
        'location',
        'added_at',
        'health_index',
        'owner_id',
    ];

    protected $casts = [
        'added_at' => 'datetime',
        'health_index' => 'integer',
    ];

    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    public function sensors()
    {
        return $this->hasMany(Sensor::class);
    }

    public function actuators()
    {
        return $this->hasMany(Actuator::class);
    }

    public function notifications()
    {
        return $this->hasMany(PlantNotification::class);
    }
}
