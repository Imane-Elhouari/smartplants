<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Sensor;
use App\Models\SensorReading;
use Carbon\Carbon;
use Inertia\Inertia;

class SensorReadingController extends Controller
{
    public function index(Sensor $plant)
    {
        // NOTE: route is admin.plants.readings, $plant is actually the plant
        // We'll handle this via the plant's sensors
        $plant->load(['sensors.sensorType', 'sensors.readings' => function($q) {
            $q->where('recorded_at', '>=', Carbon::now()->subHours(24))
              ->orderBy('recorded_at', 'asc');
        }]);

        return Inertia::render('Admin/Plants/Readings', [
            'plant' => $plant,
        ]);
    }
}
