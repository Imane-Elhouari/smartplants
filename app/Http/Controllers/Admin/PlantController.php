<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePlantRequest;
use App\Http\Requests\UpdatePlantRequest;
use App\Models\Plant;
use App\Models\User;
use App\Services\PlantService;
use Inertia\Inertia;

class PlantController extends Controller
{
    public function __construct(protected PlantService $plantService) {}

    public function index()
    {
        $query = Plant::with(['owner', 'sensors.sensorType', 'actuators.actuatorType'])
            ->orderBy('created_at', 'desc');

        if ($search = request('search')) {
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('species', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        $plants = $query->paginate(12)->withQueryString();

        return Inertia::render('Admin/Plants/Index', [
            'plants' => $plants,
            'filters' => request()->only(['search']),
        ]);
    }

    public function create()
    {
        $users = User::role('member')->select('id', 'name', 'email')->get();

        return Inertia::render('Admin/Plants/Create', [
            'users' => $users,
        ]);
    }

    public function store(StorePlantRequest $request)
    {
        $data = $request->validated();
        $data['owner_id'] = $data['owner_id'] ?? auth()->id();
        $data['added_at'] = now();

        Plant::create($data);

        return redirect()->route('admin.plants.index')
            ->with('success', 'Plante créée avec succès !');
    }

    public function show(Plant $plant)
    {
        $plant->load([
            'owner',
            'sensors.sensorType',
            'sensors.alertThreshold',
            'actuators.actuatorType',
            'notifications' => fn($q) => $q->latest()->take(10),
        ]);

        // Attach latest reading to each sensor
        foreach ($plant->sensors as $sensor) {
            $sensor->setRelation('latest_reading',
                $sensor->readings()->latest('recorded_at')->first()
            );
        }

        return Inertia::render('Admin/Plants/Show', [
            'plant' => $plant,
        ]);
    }

    public function edit(Plant $plant)
    {
        $users = User::role('member')->select('id', 'name', 'email')->get();

        return Inertia::render('Admin/Plants/Edit', [
            'plant' => $plant,
            'users' => $users,
        ]);
    }

    public function update(UpdatePlantRequest $request, Plant $plant)
    {
        $plant->update($request->validated());

        return redirect()->route('admin.plants.show', $plant)
            ->with('success', 'Plante mise à jour !');
    }

    public function destroy(Plant $plant)
    {
        $plant->delete();

        return redirect()->route('admin.plants.index')
            ->with('success', 'Plante supprimée.');
    }
}
