<?php

namespace App\Listeners;

use App\Events\SensorReadingRecorded;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class BroadcastSensorReading
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(SensorReadingRecorded $event): void
    {
        //
    }
}
