<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Plant;
use App\Models\PlantNotification;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        
        $plants = Plant::where('owner_id', $user->id)
            ->with(['sensors.sensorType'])
            ->get();

        // For each plant, attach latest sensor readings
        foreach ($plants as $plant) {
            foreach ($plant->sensors as $sensor) {
                $sensor->setRelation('latest_reading',
                    $sensor->readings()->latest('recorded_at')->first()
                );
            }
        }

        $unreadCount = PlantNotification::whereIn('plant_id', $plants->pluck('id'))
            ->where('is_read', false)
            ->count();

        return Inertia::render('Member/Dashboard', [
            'plants' => $plants,
            'unreadNotificationsCount' => $unreadCount,
        ]);
    }
}
