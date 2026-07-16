<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ActuatorLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'actuator_id',
        'previous_state',
        'new_state',
        'triggered_by',
        'user_id',
    ];

    protected $casts = [
        'previous_state' => 'boolean',
        'new_state' => 'boolean',
    ];

    public function actuator()
    {
        return $this->belongsTo(Actuator::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
