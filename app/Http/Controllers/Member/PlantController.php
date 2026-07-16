<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Actuator;
use App\Models\Plant;
use App\Models\Sensor;
use Carbon\Carbon;
use Inertia\Inertia;

class PlantController extends Controller
{
    public function show(Plant $plant)
    {
        // Ensure user owns this plant
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        $plant->load([
            'sensors.sensorType',
            'sensors.alertThreshold',
            'actuators.actuatorType',
            'notifications' => fn($q) => $q->latest()->take(20),
        ]);

        // Attach latest reading + 24h history to each sensor
        foreach ($plant->sensors as $sensor) {
            $sensor->setRelation('latest_reading',
                $sensor->readings()->latest('recorded_at')->first()
            );
            $sensor->setRelation('readings',
                $sensor->readings()
                    ->where('recorded_at', '>=', Carbon::now()->subHours(24))
                    ->orderBy('recorded_at', 'asc')
                    ->get()
            );
        }

        // Available sensors/actuators for this member to pick from
        $availableSensors = Sensor::available()->with('sensorType')->get();
        $availableActuators = Actuator::available()->with('actuatorType')->get();

        return Inertia::render('Member/Plants/Show', [
            'plant'              => $plant,
            'availableSensors'   => $availableSensors,
            'availableActuators' => $availableActuators,
        ]);
    }

    /**
     * Attach an available sensor to the member's plant.
     */
    public function attachSensor(Plant $plant, Sensor $sensor)
    {
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        if ($sensor->plant_id !== null) {
            return back()->with('error', 'Ce capteur est déjà utilisé par une autre plante.');
        }

        $sensor->update(['plant_id' => $plant->id]);

        return back()->with('success', 'Capteur ajouté à votre plante.');
    }

    /**
     * Detach a sensor from the member's plant (return to pool).
     */
    public function detachSensor(Plant $plant, Sensor $sensor)
    {
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        if ($sensor->plant_id !== $plant->id) {
            abort(403);
        }

        $sensor->update(['plant_id' => null]);

        return back()->with('success', 'Capteur retiré de votre plante.');
    }

    /**
     * Attach an available actuator to the member's plant.
     */
    public function attachActuator(Plant $plant, Actuator $actuator)
    {
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        if ($actuator->plant_id !== null) {
            return back()->with('error', "Cet actionneur est déjà utilisé par une autre plante.");
        }

        $actuator->update(['plant_id' => $plant->id]);

        return back()->with('success', "Actionneur ajouté à votre plante.");
    }

    /**
     * Detach an actuator from the member's plant.
     */
    public function detachActuator(Plant $plant, Actuator $actuator)
    {
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        if ($actuator->plant_id !== $plant->id) {
            abort(403);
        }

        $actuator->update(['plant_id' => null]);

        return back()->with('success', "Actionneur retiré de votre plante.");
    }

    /**
     * Toggle a sensor's activation state (owned by member's plant).
     */
    public function toggleSensor(Plant $plant, Sensor $sensor, \Illuminate\Http\Request $request)
    {
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        if ($sensor->plant_id !== $plant->id) {
            abort(403);
        }

        $request->validate(['is_active' => ['required', 'boolean']]);
        $sensor->update(['is_active' => $request->boolean('is_active')]);

        return back()->with('success', 'Statut du capteur mis à jour.');
    }

    /**
     * Toggle an actuator's state state (owned by member's plant).
     */
    public function toggleActuator(Plant $plant, Actuator $actuator, \Illuminate\Http\Request $request, \App\Services\ActuatorService $actuatorService)
    {
        if ($plant->owner_id !== auth()->id()) {
            abort(403);
        }

        if ($actuator->plant_id !== $plant->id) {
            abort(403);
        }

        $request->validate(['state' => ['required', 'boolean']]);

        $actuatorService->toggleActuator(
            $actuator->id,
            $request->boolean('state'),
            'manual',
            auth()->id()
        );

        return back();
    }
}
