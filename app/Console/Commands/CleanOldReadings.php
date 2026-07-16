<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\SensorReading;
use Carbon\Carbon;

class CleanOldReadings extends Command
{
    protected $signature = 'iot:clean {--days=90 : Number of days to keep data}';
    protected $description = 'Clean old sensor readings to save database space';

    public function handle(): int
    {
        $days = (int) $this->option('days');
        $date = Carbon::now()->subDays($days);

        $this->info("Cleaning sensor readings older than {$days} days ({$date->toDateString()})...");

        $count = SensorReading::where('recorded_at', '<', $date)->delete();

        $this->info("Deleted {$count} old readings.");

        return self::SUCCESS;
    }
}

