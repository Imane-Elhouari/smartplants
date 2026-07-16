<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Plant;
use App\Models\Sensor;
use App\Models\SensorType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SensorController extends Controller
{
    /**
     * Display all sensors (pool: available + assigned).
     */
    public function index(Request $request)
    {
        $query = Sensor::with(['sensorType', 'plant']);

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhereHas('sensorType', function ($sq) use ($search) {
                      $sq->where('name', 'like', "%{$search}%")
                        ->orWhere('unit', 'like', "%{$search}%");
                  })
                  ->orWhereHas('plant', function ($pq) use ($search) {
                      $pq->where('name', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->filled('type_id')) {
            $query->where('sensor_type_id', $request->input('type_id'));
        }

        $sensors = $query->get();
        $sensorTypes = SensorType::where('is_active', true)->get();
        $plants = Plant::all(['id', 'name']);

        return Inertia::render('Admin/Sensors/Index', [
            'sensors'     => $sensors,
            'sensorTypes' => $sensorTypes,
            'plants'      => $plants,
            'filters'     => $request->only(['search', 'type_id']),
        ]);
    }

    /**
     * Toggle the sensor's activation.
     */
    public function toggle(Request $request, Sensor $sensor)
    {
        $request->validate(['is_active' => ['required', 'boolean']]);
        $sensor->update(['is_active' => $request->boolean('is_active')]);
        return back()->with('success', 'Statut du capteur mis à jour.');
    }

    /**
     * Store a new sensor in the pool (no plant_id required).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'sensor_type_id' => ['required', 'exists:sensor_types,id'],
            'name'           => ['required', 'string', 'max:255'],
            'is_active'      => ['boolean'],
        ]);

        Sensor::create($validated);

        return back()->with('success', 'Capteur ajouté au pool.');
    }

    /**
     * Assign a sensor to a plant (exclusive lock).
     */
    public function assign(Request $request, Sensor $sensor)
    {
        $request->validate([
            'plant_id' => ['required', 'exists:plants,id'],
        ]);

        if ($sensor->plant_id !== null) {
            return back()->with('error', 'Ce capteur est déjà assigné à une plante.');
        }

        $sensor->update(['plant_id' => $request->plant_id]);

        return back()->with('success', 'Capteur assigné à la plante.');
    }

    /**
     * Unassign a sensor from its plant (return to pool).
     */
    public function unassign(Sensor $sensor)
    {
        $sensor->update(['plant_id' => null]);

        return back()->with('success', 'Capteur retiré de la plante et remis dans le pool.');
    }

    public function update(Request $request, Sensor $sensor)
    {
        $validated = $request->validate([
            'name'      => ['required', 'string', 'max:255'],
            'is_active' => ['boolean'],
        ]);

        $sensor->update($validated);

        return back()->with('success', 'Capteur mis à jour.');
    }

    public function destroy(Sensor $sensor)
    {
        $sensor->delete();

        return back()->with('success', 'Capteur supprimé.');
    }
}
