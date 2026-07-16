<?php

use App\Http\Controllers\Admin\ActuatorController;
use App\Http\Controllers\Admin\ActuatorTypeController;
use App\Http\Controllers\Admin\AlertThresholdController;
use App\Http\Controllers\Admin\AutomaticRuleController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\NotificationController as AdminNotificationController;
use App\Http\Controllers\Admin\PlantController as AdminPlantController;
use App\Http\Controllers\Admin\SensorController;
use App\Http\Controllers\Admin\SensorReadingController;
use App\Http\Controllers\Admin\SensorTypeController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Member\DashboardController as MemberDashboardController;
use App\Http\Controllers\Member\NotificationController as MemberNotificationController;
use App\Http\Controllers\Member\PlantController as MemberPlantController;

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('login');
});

Route::middleware(['auth', 'verified'])->group(function () {

    // Admin Routes
    Route::middleware(['role:admin'])->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');

        Route::resource('users', UserController::class);
        Route::resource('plants', AdminPlantController::class);
        Route::resource('sensor-types', SensorTypeController::class);
        Route::resource('actuator-types', ActuatorTypeController::class);

        // Sensor pool management
        Route::get('sensors', [SensorController::class, 'index'])->name('sensors.index');
        Route::post('sensors', [SensorController::class, 'store'])->name('sensors.store');
        Route::put('sensors/{sensor}', [SensorController::class, 'update'])->name('sensors.update');
        Route::delete('sensors/{sensor}', [SensorController::class, 'destroy'])->name('sensors.destroy');
        Route::post('sensors/{sensor}/assign', [SensorController::class, 'assign'])->name('sensors.assign');
        Route::post('sensors/{sensor}/unassign', [SensorController::class, 'unassign'])->name('sensors.unassign');
        Route::post('sensors/{sensor}/toggle', [SensorController::class, 'toggle'])->name('sensors.toggle');

        // Actuator pool management
        Route::get('actuators', [ActuatorController::class, 'index'])->name('actuators.index');
        Route::post('actuators', [ActuatorController::class, 'store'])->name('actuators.store');
        Route::put('actuators/{actuator}', [ActuatorController::class, 'update'])->name('actuators.update');
        Route::delete('actuators/{actuator}', [ActuatorController::class, 'destroy'])->name('actuators.destroy');
        Route::post('actuators/{actuator}/assign', [ActuatorController::class, 'assign'])->name('actuators.assign');
        Route::post('actuators/{actuator}/unassign', [ActuatorController::class, 'unassign'])->name('actuators.unassign');
        Route::post('actuators/{actuator}/toggle', [ActuatorController::class, 'toggle'])->name('actuators.toggle');

        Route::get('plants/{plant}/readings', [SensorReadingController::class, 'index'])->name('plants.readings');

        Route::get('notifications', [AdminNotificationController::class, 'index'])->name('notifications.index');
        Route::post('notifications/{notification}/read', [AdminNotificationController::class, 'markAsRead'])->name('notifications.read');

        Route::get('settings/thresholds', [AlertThresholdController::class, 'index'])->name('settings.thresholds');
        Route::put('settings/thresholds/{threshold}', [AlertThresholdController::class, 'update'])->name('thresholds.update');

        Route::resource('sensors.thresholds', AlertThresholdController::class)->shallow();
        Route::resource('plants.automatic-rules', AutomaticRuleController::class)->shallow();
    });

    // Member Routes
    Route::middleware(['role:member|admin'])->prefix('member')->name('member.')->group(function () {
        Route::get('/dashboard', [MemberDashboardController::class, 'index'])->name('dashboard');
        Route::get('/plants/{plant}', [MemberPlantController::class, 'show'])->name('plants.show')->middleware('owns_plant');

        // Member sensor/actuator management for their plants
        Route::post('/plants/{plant}/sensors/{sensor}/attach', [MemberPlantController::class, 'attachSensor'])->name('plants.sensors.attach');
        Route::delete('/plants/{plant}/sensors/{sensor}/detach', [MemberPlantController::class, 'detachSensor'])->name('plants.sensors.detach');
        Route::post('/plants/{plant}/actuators/{actuator}/attach', [MemberPlantController::class, 'attachActuator'])->name('plants.actuators.attach');
        Route::delete('/plants/{plant}/actuators/{actuator}/detach', [MemberPlantController::class, 'detachActuator'])->name('plants.actuators.detach');
        Route::post('/plants/{plant}/sensors/{sensor}/toggle', [MemberPlantController::class, 'toggleSensor'])->name('plants.sensors.toggle');
        Route::post('/plants/{plant}/actuators/{actuator}/toggle', [MemberPlantController::class, 'toggleActuator'])->name('plants.actuators.toggle');

        Route::get('notifications', [MemberNotificationController::class, 'index'])->name('notifications.index');
        Route::post('notifications/{notification}/read', [MemberNotificationController::class, 'markAsRead'])->name('notifications.read');
    });

    // Route for redirection after login based on role
    Route::get('/dashboard', function () {
        if (auth()->user()->hasRole('admin')) {
            return redirect()->route('admin.dashboard');
        }
        return redirect()->route('member.dashboard');
    })->name('dashboard');

    // Profile routes are handled in settings.php
});

require __DIR__.'/auth.php';
require __DIR__.'/settings.php';
