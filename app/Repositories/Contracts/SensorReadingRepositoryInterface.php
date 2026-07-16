<?php

namespace App\Repositories\Contracts;

use App\Models\SensorReading;
use Illuminate\Database\Eloquent\Collection;

interface SensorReadingRepositoryInterface
{
    public function getLatestForSensor(int $sensorId): ?SensorReading;
    public function getHistoryForSensor(int $sensorId, int $hours = 24): Collection;
    public function create(array $data): SensorReading;
}
