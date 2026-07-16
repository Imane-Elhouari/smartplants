<?php

namespace App\Repositories\Eloquent;

use App\Models\SensorReading;
use App\Repositories\Contracts\SensorReadingRepositoryInterface;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Collection;

class SensorReadingRepository implements SensorReadingRepositoryInterface
{
    public function getLatestForSensor(int $sensorId): ?SensorReading
    {
        return SensorReading::where('sensor_id', $sensorId)
            ->orderBy('recorded_at', 'desc')
            ->first();
    }

    public function getHistoryForSensor(int $sensorId, int $hours = 24): Collection
    {
        return SensorReading::where('sensor_id', $sensorId)
            ->where('recorded_at', '>=', Carbon::now()->subHours($hours))
            ->orderBy('recorded_at', 'asc')
            ->get();
    }

    public function create(array $data): SensorReading
    {
        return SensorReading::create($data);
    }
}
