<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Actuator;
use App\Models\ActuatorType;
use App\Models\Plant;
use App\Services\ActuatorService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActuatorController extends Controller
{
    public function __construct(protected ActuatorService $actuatorService) {}

    /**
     * Display all actuators (pool: available + assigned).
     */
    public function index(Request $request)
    {
        $query = Actuator::with(['actuatorType', 'plant']);

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhereHas('actuatorType', function ($aq) use ($search) {
                      $aq->where('name', 'like', "%{$search}%");
                  })
                  ->orWhereHas('plant', function ($pq) use ($search) {
                      $pq->where('name', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->filled('type_id')) {
            $query->where('actuator_type_id', $request->input('type_id'));
        }

        $actuators = $query->get();
        $actuatorTypes = ActuatorType::where('is_active', true)->get();
        $plants = Plant::all(['id', 'name']);

        return Inertia::render('Admin/Actuators/Index', [
            'actuators'     => $actuators,
            'actuatorTypes' => $actuatorTypes,
            'plants'        => $plants,
            'filters'       => $request->only(['search', 'type_id']),
        ]);
    }

    /**
     * Store a new actuator in the pool (no plant required).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'actuator_type_id' => ['required', 'exists:actuator_types,id'],
            'name'             => ['required', 'string', 'max:255'],
            'description'      => ['nullable', 'string'],
        ]);

        Actuator::create($validated);

        return back()->with('success', "Actionneur ajouté au pool.");
    }

    /**
     * Assign an actuator to a plant (exclusive lock).
     */
    public function assign(Request $request, Actuator $actuator)
    {
        $request->validate([
            'plant_id' => ['required', 'exists:plants,id'],
        ]);

        if ($actuator->plant_id !== null) {
            return back()->with('error', "Cet actionneur est déjà assigné à une plante.");
        }

        $actuator->update(['plant_id' => $request->plant_id]);

        return back()->with('success', "Actionneur assigné à la plante.");
    }

    /**
     * Unassign an actuator from its plant (return to pool).
     */
    public function unassign(Actuator $actuator)
    {
        $actuator->update(['plant_id' => null]);

        return back()->with('success', "Actionneur retiré de la plante et remis dans le pool.");
    }

    public function update(Request $request, Actuator $actuator)
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
        ]);
        $actuator->update($validated);

        return back()->with('success', "Actionneur mis à jour.");
    }

    public function destroy(Actuator $actuator)
    {
        $plantId = $actuator->plant_id;
        $actuator->delete();

        return back()->with('success', "Actionneur supprimé.");
    }

    public function toggle(Request $request, Actuator $actuator)
    {
        $request->validate(['state' => ['required', 'boolean']]);

        $this->actuatorService->toggleActuator(
            $actuator->id,
            $request->boolean('state'),
            'manual',
            auth()->id()
        );

        return back();
    }
}
