<?php

namespace App\Jobs;

use App\Models\SensorReading;
use App\Models\PlantNotification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class CheckSensorThresholds implements ShouldQueue
{
    use Queueable;

    public function __construct(public readonly SensorReading $reading) {}

    public function handle(): void
    {
        $sensor = $this->reading->sensor;
        if (!$sensor) return;

        $threshold = $sensor->alertThreshold;
        if (!$threshold) return;

        $value = $this->reading->value;
        $isCritical = false;
        $isWarning = false;
        $message = '';

        if ($threshold->min_threshold !== null && $value < $threshold->min_threshold) {
            $isCritical = true;
            $message = "La valeur ({$value}) est passée sous le seuil critique ({$threshold->min_threshold}).";
        } elseif ($threshold->max_threshold !== null && $value > $threshold->max_threshold) {
            $isCritical = true;
            $message = "La valeur ({$value}) a dépassé le seuil critique ({$threshold->max_threshold}).";
        }

        if ($isCritical) {
            // Créer une alerte
            PlantNotification::create([
                'user_id' => $sensor->plant->owner_id,
                'plant_id' => $sensor->plant_id,
                'sensor_id' => $sensor->id,
                'type' => 'critical',
                'title' => 'Alerte Critique : ' . $sensor->name,
                'message' => $message,
                'is_read' => false,
            ]);
            
            // On pourrait envoyer un email ou une push notification ici.
            // Le broadcasting est géré par la création de notification (si on mettait un Observer) 
            // ou on peut diffuser un event manuellement.
        }
    }
}
