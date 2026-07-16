<?php

namespace App\Services;

use App\Repositories\Contracts\PlantRepositoryInterface;
use Illuminate\Database\Eloquent\Collection;

class PlantService
{
    public function __construct(
        protected PlantRepositoryInterface $plantRepository
    ) {}

    public function getUserPlants(int $userId): Collection
    {
        return $this->plantRepository->getAllForUser($userId);
    }

    public function calculateAndUpdateHealthIndex(int $plantId): void
    {
        $plant = $this->plantRepository->getById($plantId);
        if (!$plant) return;

        // Base health is 100. For each sensor out of range, deduct points.
        // This is a simple placeholder algorithm.
        $healthIndex = 100;

        foreach ($plant->sensors as $sensor) {
            $threshold = $sensor->alertThreshold;
            if (!$threshold || !$threshold->is_active) continue;

            $latestReading = $sensor->readings()->latest('recorded_at')->first();
            if (!$latestReading) continue;

            $val = $latestReading->value;
            if ($val < $threshold->min_threshold || $val > $threshold->max_threshold) {
                // Deduct 10 points for each sensor out of bounds
                $healthIndex -= 10;
            }
        }

        $healthIndex = max(0, $healthIndex); // Prevent negative health
        
        $this->plantRepository->updateHealthIndex($plantId, $healthIndex);
    }
}
