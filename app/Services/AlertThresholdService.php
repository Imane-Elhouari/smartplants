<?php

namespace App\Services;

use App\Models\SensorReading;

class AlertThresholdService
{
    public function __construct(
        protected NotificationService $notificationService,
        protected ActuatorService $actuatorService
    ) {}

    public function checkThresholdsAndAutomations(SensorReading $reading): void
    {
        $sensor = $reading->sensor;
        $plant = $sensor->plant;
        $val = $reading->value;

        // 1. Check Alerts
        if ($sensor->alertThreshold && $sensor->alertThreshold->is_active) {
            $threshold = $sensor->alertThreshold;
            
            if ($val < $threshold->min_threshold) {
                $this->notificationService->createNotification(
                    $plant->id,
                    "Alerte : Valeur trop faible",
                    "Le capteur {$sensor->name} a détecté une valeur de {$val} (Minimum: {$threshold->min_threshold})",
                    "warning",
                    $sensor->id
                );
            } elseif ($val > $threshold->max_threshold) {
                $this->notificationService->createNotification(
                    $plant->id,
                    "Alerte : Valeur trop élevée",
                    "Le capteur {$sensor->name} a détecté une valeur de {$val} (Maximum: {$threshold->max_threshold})",
                    "critical",
                    $sensor->id
                );
            }
        }

        // 2. Check Automatic Rules
        $rules = $plant->automaticRules()->where('is_active', true)->where('sensor_id', $sensor->id)->get();
        foreach ($rules as $rule) {
            $conditionMet = false;
            switch ($rule->condition_operator) {
                case 'lt':
                    $conditionMet = $val < $rule->threshold_value;
                    break;
                case 'gt':
                    $conditionMet = $val > $rule->threshold_value;
                    break;
                case 'lte':
                    $conditionMet = $val <= $rule->threshold_value;
                    break;
                case 'gte':
                    $conditionMet = $val >= $rule->threshold_value;
                    break;
            }

            if ($conditionMet) {
                $this->actuatorService->toggleActuator($rule->actuator_id, $rule->target_state, 'automatic');
            }
        }
    }
}
