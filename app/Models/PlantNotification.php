<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PlantNotification extends Model
{
    use HasFactory;

    protected $fillable = [
        'plant_id',
        'sensor_id',
        'title',
        'message',
        'type',
        'is_read',
        'read_at',
    ];

    protected $casts = [
        'is_read' => 'boolean',
        'read_at' => 'datetime',
    ];

    public function plant()
    {
        return $this->belongsTo(Plant::class);
    }

    public function sensor()
    {
        return $this->belongsTo(Sensor::class);
    }
}
