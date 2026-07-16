<?php

namespace App\Providers;

use App\Repositories\Contracts\ActuatorRepositoryInterface;
use App\Repositories\Contracts\PlantRepositoryInterface;
use App\Repositories\Contracts\SensorReadingRepositoryInterface;
use App\Repositories\Eloquent\ActuatorRepository;
use App\Repositories\Eloquent\PlantRepository;
use App\Repositories\Eloquent\SensorReadingRepository;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(PlantRepositoryInterface::class, PlantRepository::class);
        $this->app->bind(SensorReadingRepositoryInterface::class, SensorReadingRepository::class);
        $this->app->bind(ActuatorRepositoryInterface::class, ActuatorRepository::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
