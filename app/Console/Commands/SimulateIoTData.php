<?php

namespace App\Console\Commands;

use App\Events\SensorReadingRecorded;
use App\Models\Sensor;
use App\Models\SensorReading;
use Illuminate\Console\Command;

class SimulateIoTData extends Command
{
    protected $signature = 'iot:simulate {--interval=5 : Seconds between readings}';
    protected $description = 'Simulate IoT sensor data for demo purposes';

    public function handle(): int
    {
        $interval = (int) $this->option('interval');
        $sensors = Sensor::with('sensorType')->where('is_active', true)->get();

        if ($sensors->isEmpty()) {
            $this->error('No active sensors found.');
            return self::FAILURE;
        }

        $this->info("Starting IoT simulation for {$sensors->count()} sensors. Press Ctrl+C to stop.");
        $this->newLine();

        while (true) {
            foreach ($sensors as $sensor) {
                $min = $sensor->sensorType->min_value ?? 0;
                $max = $sensor->sensorType->max_value ?? 100;

                // Simulate realistic fluctuation
                $lastReading = $sensor->readings()->latest('recorded_at')->first();
                $baseValue = $lastReading ? (float) $lastReading->value : ($min + ($max - $min) / 2);
                $fluctuation = ($max - $min) * 0.02; // 2% fluctuation
                $value = $baseValue + (rand(-100, 100) / 100) * $fluctuation;
                $value = max($min, min($max, round($value, 2)));

                $reading = SensorReading::create([
                    'sensor_id'   => $sensor->id,
                    'value'       => $value,
                    'recorded_at' => now(),
                ]);

                // Fire the event (broadcasts via Reverb)
                event(new SensorReadingRecorded($reading));
                
                // Dispatch background jobs for notifications and automations
                \App\Jobs\CheckSensorThresholds::dispatch($reading);
                \App\Jobs\ProcessAutomaticRules::dispatch($reading);

                $this->line("  <info>{$sensor->name}</info>: <comment>{$value} {$sensor->sensorType->unit}</comment>");
            }

            $this->newLine();
            $this->info("Waiting {$interval}s for next round...");
            sleep($interval);
        }

        return self::SUCCESS;
    }
}
