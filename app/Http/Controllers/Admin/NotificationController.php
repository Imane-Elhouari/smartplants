<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PlantNotification;
use App\Services\NotificationService;
use Inertia\Inertia;

class NotificationController extends Controller
{
    public function __construct(protected NotificationService $notificationService) {}

    public function index()
    {
        $notifications = PlantNotification::with('plant', 'sensor')
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('Admin/Notifications/Index', [
            'notifications' => $notifications,
        ]);
    }

    public function markAsRead(PlantNotification $notification)
    {
        $this->notificationService->markAsRead($notification->id);

        return back();
    }
}
