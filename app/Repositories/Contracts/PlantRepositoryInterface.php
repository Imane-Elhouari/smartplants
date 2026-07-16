<?php

namespace App\Repositories\Contracts;

use App\Models\Plant;
use Illuminate\Database\Eloquent\Collection;

interface PlantRepositoryInterface
{
    public function getAllForUser(int $userId): Collection;
    public function getById(int $id): ?Plant;
    public function create(array $data): Plant;
    public function update(int $id, array $data): bool;
    public function delete(int $id): bool;
    public function updateHealthIndex(int $id, int $healthIndex): bool;
}
