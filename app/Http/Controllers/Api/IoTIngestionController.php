<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreIoTSensorReadingRequest;
use App\Models\Plant;
use App\Services\SensorReadingService;
use App\Events\SensorReadingRecorded;

class IoTIngestionController extends Controller
{
    public function __construct(
        protected SensorReadingService $readingService
    ) {}

    public function store(StoreIoTSensorReadingRequest $request)
    {
        $data = $request->validated();
        if (!isset($data['recorded_at'])) {
            $data['recorded_at'] = now();
        }

        $reading = $this->readingService->recordReading($data);

        // Dispatch event for real-time broadcasting & automations
        event(new SensorReadingRecorded($reading));
        
        // Dispatch background jobs for notifications and automations
        \App\Jobs\CheckSensorThresholds::dispatch($reading);
        \App\Jobs\ProcessAutomaticRules::dispatch($reading);

        return response()->json([
            'success' => true,
            'message' => 'Reading recorded successfully',
            'data' => $reading
        ], 201);
    }

    public function getActuatorStatus(Plant $plant)
    {
        $actuators = $plant->actuators()->select('id', 'name', 'state')->get();

        return response()->json([
            'success' => true,
            'actuators' => $actuators
        ]);
    }
}
