<?php

namespace App\Events;

use App\Models\SensorReading;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class SensorReadingRecorded implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public readonly SensorReading $reading) {}

    public function broadcastOn(): array
    {
        // Broadcast to the plant's channel so all clients watching that plant get updates
        return [
            new Channel("plant.{$this->reading->sensor->plant_id}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'sensor.reading.recorded';
    }

    public function broadcastWith(): array
    {
        return [
            'sensor_id'   => $this->reading->sensor_id,
            'value'       => $this->reading->value,
            'recorded_at' => $this->reading->recorded_at,
            'plant_id'    => $this->reading->sensor->plant_id,
        ];
    }
}
