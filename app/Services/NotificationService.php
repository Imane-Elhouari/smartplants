<?php

namespace App\Services;

use App\Models\PlantNotification;

class NotificationService
{
    public function createNotification(int $plantId, string $title, string $message, string $type = 'info', ?int $sensorId = null): PlantNotification
    {
        $notification = PlantNotification::create([
            'plant_id' => $plantId,
            'sensor_id' => $sensorId,
            'title' => $title,
            'message' => $message,
            'type' => $type,
        ]);

        // Broadcast to specific plant owner (and admins) would happen here
        
        return $notification;
    }

    public function markAsRead(int $notificationId): bool
    {
        $notification = PlantNotification::find($notificationId);
        if (!$notification) return false;

        return $notification->update([
            'is_read' => true,
            'read_at' => now(),
        ]);
    }
}
