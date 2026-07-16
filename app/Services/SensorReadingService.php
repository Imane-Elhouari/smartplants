<?php

namespace App\Services;

use App\Repositories\Contracts\SensorReadingRepositoryInterface;
use App\Models\SensorReading;

class SensorReadingService
{
    public function __construct(
        protected SensorReadingRepositoryInterface $readingRepository,
        protected PlantService $plantService
    ) {}

    public function recordReading(array $data): SensorReading
    {
        $reading = $this->readingRepository->create($data);
        
        // When a new reading is recorded, we should check thresholds 
        // and update the plant health index. This would normally be 
        // deferred to a Job or Event to avoid blocking the IoT request.
        
        // We'll dispatch an event later (Phase 4 / 8), 
        // for now we'll just call calculateAndUpdateHealthIndex directly if we had the plant_id.
        // We can get it from the sensor.
        $this->plantService->calculateAndUpdateHealthIndex($reading->sensor->plant_id);

        return $reading;
    }
}
