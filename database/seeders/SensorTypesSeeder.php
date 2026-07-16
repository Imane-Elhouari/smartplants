<?php

namespace Database\Seeders;

use App\Models\SensorType;
use Illuminate\Database\Seeder;

class SensorTypesSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            ['name' => 'Humidité du sol', 'unit' => '%', 'min_value' => 0, 'max_value' => 100, 'icon' => 'droplets', 'color' => '#3b82f6'],
            ['name' => 'Température du sol', 'unit' => '°C', 'min_value' => -10, 'max_value' => 50, 'icon' => 'thermometer', 'color' => '#ef4444'],
            ['name' => 'Température de l\'air', 'unit' => '°C', 'min_value' => -20, 'max_value' => 60, 'icon' => 'thermometer-sun', 'color' => '#f97316'],
            ['name' => 'Humidité de l\'air', 'unit' => '%', 'min_value' => 0, 'max_value' => 100, 'icon' => 'cloud-rain', 'color' => '#0ea5e9'],
            ['name' => 'Luminosité', 'unit' => 'Lux', 'min_value' => 0, 'max_value' => 100000, 'icon' => 'sun', 'color' => '#eab308'],
            ['name' => 'Niveau d\'eau', 'unit' => '%', 'min_value' => 0, 'max_value' => 100, 'icon' => 'waves', 'color' => '#06b6d4'],
            ['name' => 'pH', 'unit' => 'pH', 'min_value' => 0, 'max_value' => 14, 'icon' => 'flask-conical', 'color' => '#8b5cf6'],
            ['name' => 'Conductivité électrique (EC)', 'unit' => 'mS/cm', 'min_value' => 0, 'max_value' => 10, 'icon' => 'zap', 'color' => '#10b981'],
        ];

        foreach ($types as $type) {
            SensorType::firstOrCreate(['name' => $type['name']], $type);
        }
    }
}
