<?php

namespace App\Repositories\Eloquent;

use App\Models\Actuator;
use App\Repositories\Contracts\ActuatorRepositoryInterface;

class ActuatorRepository implements ActuatorRepositoryInterface
{
    public function getById(int $id): ?Actuator
    {
        return Actuator::with('actuatorType')->find($id);
    }

    public function toggleState(int $id, bool $state): bool
    {
        $actuator = Actuator::find($id);
        if (!$actuator) return false;

        return $actuator->update([
            'state' => $state,
            'last_toggled_at' => now()
        ]);
    }
}
