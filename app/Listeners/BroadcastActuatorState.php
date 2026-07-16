<?php

namespace App\Listeners;

use App\Events\ActuatorToggled;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class BroadcastActuatorState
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
    public function handle(ActuatorToggled $event): void
    {
        //
    }
}
