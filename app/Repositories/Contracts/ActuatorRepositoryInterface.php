<?php

namespace App\Repositories\Contracts;

use App\Models\Actuator;

interface ActuatorRepositoryInterface
{
    public function getById(int $id): ?Actuator;
    public function toggleState(int $id, bool $state): bool;
}
