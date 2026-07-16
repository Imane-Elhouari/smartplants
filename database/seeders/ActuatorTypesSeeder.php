<?php

namespace Database\Seeders;

use App\Models\ActuatorType;
use Illuminate\Database\Seeder;

class ActuatorTypesSeeder extends Seeder
{
    public function run(): void
    {
        $types = [
            ['name' => 'Pompe d\'arrosage', 'description' => 'Active l\'arrosage automatique', 'icon' => 'droplets'],
            ['name' => 'Ventilateur', 'description' => 'Aère la zone de culture', 'icon' => 'wind'],
            ['name' => 'Lampe de croissance', 'description' => 'Fournit de la lumière artificielle', 'icon' => 'lightbulb'],
            ['name' => 'LED d\'authentification', 'description' => 'Indique l\'état du système', 'icon' => 'activity'],
            ['name' => 'Buzzer', 'description' => 'Alerte sonore en cas de problème critique', 'icon' => 'volume-2'],
        ];

        foreach ($types as $type) {
            ActuatorType::firstOrCreate(['name' => $type['name']], $type);
        }
    }
}
