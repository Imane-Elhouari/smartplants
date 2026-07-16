<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActuatorType;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActuatorTypeController extends Controller
{
    public function index(Request $request)
    {
        $query = ActuatorType::withCount('actuators');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $actuatorTypes = $query->get();
        return Inertia::render('Admin/ActuatorTypes/Index', [
            'actuatorTypes' => $actuatorTypes,
            'filters'       => $request->only(['search']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255', 'unique:actuator_types,name'],
            'description' => ['nullable', 'string'],
            'icon'        => ['nullable', 'string', 'max:10'],
            'is_active'   => ['boolean'],
        ]);

        ActuatorType::create($validated);

        return back()->with('success', "Type d'actionneur créé avec succès.");
    }

    public function update(Request $request, ActuatorType $actuatorType)
    {
        $validated = $request->validate([
            'name'        => ['required', 'string', 'max:255', 'unique:actuator_types,name,' . $actuatorType->id],
            'description' => ['nullable', 'string'],
            'icon'        => ['nullable', 'string', 'max:10'],
            'is_active'   => ['boolean'],
        ]);

        $actuatorType->update($validated);

        return back()->with('success', "Type d'actionneur mis à jour.");
    }

    public function destroy(ActuatorType $actuatorType)
    {
        if ($actuatorType->actuators()->count() > 0) {
            return back()->with('error', "Impossible de supprimer: des actionneurs utilisent ce type.");
        }

        $actuatorType->delete();

        return back()->with('success', "Type d'actionneur supprimé.");
    }
}
