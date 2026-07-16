<?php

use App\Http\Controllers\Api\IoTIngestionController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// IoT Endpoints (protected by sanctum and rate limiter)
Route::middleware(['auth:sanctum', 'throttle:600,1'])->prefix('iot')->name('iot.')->group(function () {
    Route::post('/sensor-readings', [IoTIngestionController::class, 'store'])->name('sensor-readings.store');
    Route::get('/actuator-status/{plant}', [IoTIngestionController::class, 'getActuatorStatus'])->name('actuator-status');
});
