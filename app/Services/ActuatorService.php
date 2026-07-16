<?php

namespace App\Services;

use App\Repositories\Contracts\ActuatorRepositoryInterface;
use App\Models\ActuatorLog;

class ActuatorService
{
    public function __construct(
        protected ActuatorRepositoryInterface $actuatorRepository
    ) {}

    public function toggleActuator(int $actuatorId, bool $newState, string $triggeredBy = 'manual', ?int $userId = null): bool
    {
        $actuator = $this->actuatorRepository->getById($actuatorId);
        if (!$actuator || $actuator->state === $newState) {
            return false;
        }

        $previousState = $actuator->state;

        // Toggle state
        $success = $this->actuatorRepository->toggleState($actuatorId, $newState);

        if ($success) {
            // Log the action
            ActuatorLog::create([
                'actuator_id' => $actuatorId,
                'previous_state' => $previousState,
                'new_state' => $newState,
                'triggered_by' => $triggeredBy,
                'user_id' => $userId,
            ]);

            // We would also dispatch a broadcast event here later.
        }

        return $success;
    }
}
