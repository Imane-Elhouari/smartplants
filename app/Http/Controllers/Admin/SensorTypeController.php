<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SensorType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SensorTypeController extends Controller
{
    public function index(Request $request)
    {
        $query = SensorType::withCount('sensors');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('unit', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $sensorTypes = $query->get();
        return Inertia::render('Admin/SensorTypes/Index', [
            'sensorTypes' => $sensorTypes,
            'filters'     => $request->only(['search']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255', 'unique:sensor_types,name'],
            'unit'        => ['required', 'string', 'max:50'],
            'min_value'   => ['nullable', 'numeric'],
            'max_value'   => ['nullable', 'numeric'],
            'description' => ['nullable', 'string'],
            'icon'        => ['nullable', 'string', 'max:10'],
            'color'       => ['nullable', 'string', 'max:20'],
            'is_active'   => ['boolean'],
        ]);

        SensorType::create($validated);

        return back()->with('success', 'Type de capteur créé avec succès.');
    }

    public function update(Request $request, SensorType $sensorType)
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255', 'unique:sensor_types,name,' . $sensorType->id],
            'unit'        => ['required', 'string', 'max:50'],
            'min_value'   => ['nullable', 'numeric'],
            'max_value'   => ['nullable', 'numeric'],
            'description' => ['nullable', 'string'],
            'icon'        => ['nullable', 'string', 'max:10'],
            'color'       => ['nullable', 'string', 'max:20'],
            'is_active'   => ['boolean'],
        ]);

        $sensorType->update($validated);

        return back()->with('success', 'Type de capteur mis à jour.');
    }

    public function destroy(SensorType $sensorType)
    {
        if ($sensorType->sensors()->count() > 0) {
            return back()->with('error', 'Impossible de supprimer: des capteurs utilisent ce type.');
        }

        $sensorType->delete();

        return back()->with('success', 'Type de capteur supprimé.');
    }
}
