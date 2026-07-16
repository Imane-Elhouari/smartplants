<?php

namespace Database\Seeders;

use App\Models\Actuator;
use App\Models\ActuatorType;
use App\Models\Plant;
use App\Models\Sensor;
use App\Models\SensorReading;
use App\Models\SensorType;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create 2 Members
        $member1 = User::firstOrCreate(
            ['email' => 'member1@smartplant.local'],
            ['name' => 'John Doe', 'password' => Hash::make('password'), 'is_active' => true]
        );
        $member1->assignRole('member');

        $member2 = User::firstOrCreate(
            ['email' => 'member2@smartplant.local'],
            ['name' => 'Jane Smith', 'password' => Hash::make('password'), 'is_active' => true]
        );
        $member2->assignRole('member');

        $admin = User::where('email', 'admin@smartplant.local')->first();

        // 2. Create 3 Plants
        $plantsData = [
            ['name' => 'Monstera Deliciosa', 'species' => 'Monstera', 'location' => 'Salon', 'owner_id' => $member1->id, 'health_index' => 95],
            ['name' => 'Tomates Cerises', 'species' => 'Solanum lycopersicum', 'location' => 'Balcon', 'owner_id' => $member1->id, 'health_index' => 88],
            ['name' => 'Ficus Lyrata', 'species' => 'Ficus', 'location' => 'Bureau', 'owner_id' => $admin->id, 'health_index' => 92],
        ];

        $sensorTypes = SensorType::all();
        $actuatorTypes = ActuatorType::all();

        foreach ($plantsData as $pData) {
            $plant = Plant::firstOrCreate(
                ['name' => $pData['name'], 'owner_id' => $pData['owner_id']],
                ['species' => $pData['species'], 'location' => $pData['location'], 'health_index' => $pData['health_index'], 'added_at' => now()]
            );

            // Add 4 common sensors to each plant
            $selectedSensors = $sensorTypes->random(4);
            foreach ($selectedSensors as $sType) {
                $sensor = Sensor::firstOrCreate([
                    'plant_id' => $plant->id,
                    'sensor_type_id' => $sType->id,
                    'name' => $sType->name . ' - ' . $plant->name,
                ]);

                // Generate 30 days of readings (one per hour)
                if (SensorReading::where('sensor_id', $sensor->id)->count() === 0) {
                    $readings = [];
                    $now = Carbon::now();
                    for ($i = 0; $i < 30 * 24; $i++) {
                        $recordedAt = clone $now;
                        $recordedAt->subHours($i);
                        
                        // Fake realistic values based on sensor type ranges
                        $min = $sType->min_value ?? 0;
                        $max = $sType->max_value ?? 100;
                        $value = rand($min * 10, $max * 10) / 10; // 1 decimal place

                        $readings[] = [
                            'sensor_id' => $sensor->id,
                            'value' => $value,
                            'recorded_at' => $recordedAt,
                            'created_at' => $recordedAt,
                            'updated_at' => $recordedAt,
                        ];

                        // Insert in chunks to avoid memory issues
                        if (count($readings) >= 500) {
                            SensorReading::insert($readings);
                            $readings = [];
                        }
                    }
                    if (count($readings) > 0) {
                        SensorReading::insert($readings);
                    }
                }
            }

            // Add 2 actuators to each plant
            $selectedActuators = $actuatorTypes->random(2);
            foreach ($selectedActuators as $aType) {
                Actuator::firstOrCreate([
                    'plant_id' => $plant->id,
                    'actuator_type_id' => $aType->id,
                    'name' => $aType->name . ' - ' . $plant->name,
                ]);
            }
        }
    }
}
