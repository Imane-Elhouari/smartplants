<?php

namespace App\Jobs;

use App\Models\SensorReading;
use App\Models\AutomaticRule;
use App\Models\ActuatorLog;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\Log;

class ProcessAutomaticRules implements ShouldQueue
{
    use Queueable;

    public function __construct(public readonly SensorReading $reading) {}

    public function handle(): void
    {
        $sensor = $this->reading->sensor;
        if (!$sensor) return;

        // Fetch active rules for this sensor
        $rules = AutomaticRule::where('sensor_id', $sensor->id)
            ->where('is_active', true)
            ->get();

        foreach ($rules as $rule) {
            $conditionMet = false;
            $value = $this->reading->value;

            switch ($rule->condition_operator) {
                case '>': $conditionMet = $value > $rule->condition_value; break;
                case '<': $conditionMet = $value < $rule->condition_value; break;
                case '=': $conditionMet = $value == $rule->condition_value; break;
                case '>=': $conditionMet = $value >= $rule->condition_value; break;
                case '<=': $conditionMet = $value <= $rule->condition_value; break;
            }

            if ($conditionMet) {
                // Determine action (turn on/off)
                $newState = strtolower($rule->action) === 'turn_on';
                $actuator = $rule->actuator;

                if ($actuator && $actuator->is_active !== $newState) {
                    $actuator->update(['is_active' => $newState]);

                    ActuatorLog::create([
                        'actuator_id' => $actuator->id,
                        'action' => $newState ? 'turned_on' : 'turned_off',
                        'triggered_by' => 'system_rule',
                        'details' => "Règle automatique déclenchée: {$sensor->name} {$rule->condition_operator} {$rule->condition_value}",
                    ]);

                    Log::info("Automatic rule triggered for actuator {$actuator->name} (newState: {$newState})");
                }
            }
        }
    }
}
