<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Plant;
use App\Models\SensorReading;
use App\Models\PlantNotification;
use App\Models\User;
use Carbon\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalPlants  = Plant::count();
        $totalUsers   = User::count();
        $totalReadings = SensorReading::whereDate('recorded_at', Carbon::today())->count();
        $criticalAlerts = PlantNotification::where('type', 'critical')->where('is_read', false)->count();
        $warningAlerts  = PlantNotification::where('type', 'warning')->where('is_read', false)->count();

        // Recent plants with health info
        $recentPlants = Plant::with(['sensors.sensorType'])
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get();

        // Last 7 days readings chart data
        $readingsPerDay = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            $readingsPerDay[] = [
                'date'  => $date->format('d/m'),
                'count' => SensorReading::whereDate('recorded_at', $date)->count(),
            ];
        }

        // Health distribution
        $healthyCount  = Plant::where('health_index', '>=', 80)->count();
        $warningCount  = Plant::whereBetween('health_index', [50, 79])->count();
        $criticalCount = Plant::where('health_index', '<', 50)->count();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalPlants'   => $totalPlants,
                'totalUsers'    => $totalUsers,
                'totalReadings' => $totalReadings,
                'criticalAlerts' => $criticalAlerts,
                'warningAlerts'  => $warningAlerts,
                'healthyPlants'  => $healthyCount,
                'warningPlants'  => $warningCount,
                'criticalPlants' => $criticalCount,
            ],
            'recentPlants'   => $recentPlants,
            'readingsPerDay' => $readingsPerDay,
        ]);
    }
}
