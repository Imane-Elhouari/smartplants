<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AlertThreshold;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AlertThresholdController extends Controller
{
    public function index()
    {
        $thresholds = AlertThreshold::with([
            'sensor.plant',
            'sensor.sensorType',
        ])->get();

        return Inertia::render('Admin/Settings/Thresholds', [
            'thresholds' => $thresholds,
        ]);
    }

    public function update(Request $request, AlertThreshold $threshold)
    {
        $request->validate([
            'min_threshold' => ['nullable', 'numeric'],
            'max_threshold' => ['nullable', 'numeric'],
        ]);

        $threshold->update([
            'min_threshold' => $request->input('min_threshold'),
            'max_threshold' => $request->input('max_threshold'),
        ]);

        return back()->with('success', 'Seuils mis à jour.');
    }
}
