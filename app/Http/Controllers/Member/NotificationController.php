<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Plant;
use App\Models\PlantNotification;
use App\Services\NotificationService;
use Inertia\Inertia;

class NotificationController extends Controller
{
    public function __construct(protected NotificationService $notificationService) {}

    public function index()
    {
        $user = auth()->user();
        $plantIds = Plant::where('owner_id', $user->id)->pluck('id');

        $notifications = PlantNotification::whereIn('plant_id', $plantIds)
            ->with('plant', 'sensor')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('Member/Notifications/Index', [
            'notifications' => $notifications,
        ]);
    }

    public function markAsRead(PlantNotification $notification)
    {
        $plantIds = Plant::where('owner_id', auth()->id())->pluck('id');
        if (!$plantIds->contains($notification->plant_id)) {
            abort(403);
        }
        
        $this->notificationService->markAsRead($notification->id);

        return back();
    }
}
