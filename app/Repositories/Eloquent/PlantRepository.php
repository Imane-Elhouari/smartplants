<?php

namespace App\Repositories\Eloquent;

use App\Models\Plant;
use App\Repositories\Contracts\PlantRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class PlantRepository implements PlantRepositoryInterface
{
    public function getAllForUser(int $userId): Collection
    {
        return Plant::where('owner_id', $userId)->get();
    }

    public function getById(int $id): ?Plant
    {
        return Plant::with(['sensors.sensorType', 'actuators.actuatorType'])->find($id);
    }

    public function create(array $data): Plant
    {
        return Plant::create($data);
    }

    public function update(int $id, array $data): bool
    {
        $plant = Plant::find($id);
        if (!$plant) return false;
        
        return $plant->update($data);
    }

    public function delete(int $id): bool
    {
        $plant = Plant::find($id);
        if (!$plant) return false;

        return $plant->delete();
    }

    public function updateHealthIndex(int $id, int $healthIndex): bool
    {
        return $this->update($id, ['health_index' => $healthIndex]);
    }
}
