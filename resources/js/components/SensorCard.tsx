import { Sensor } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import * as LucideIcons from 'lucide-react';
import { Activity } from 'lucide-react';
import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import { toast } from 'sonner';

interface SensorCardProps {
    sensor: Sensor;
}

export default function SensorCard({ sensor }: SensorCardProps) {
    const [isProcessing, setIsProcessing] = useState(false);
    const { auth } = usePage().props as any;
    
    // Dynamically render icon
    const iconName = sensor.sensor_type?.icon || 'Activity';
    // @ts-ignore
    const IconComponent = LucideIcons[iconName.charAt(0).toUpperCase() + iconName.slice(1).replace(/-./g, x=>x[1].toUpperCase())] || Activity;
    
    const latestReading = sensor.latest_reading;
    const value = latestReading ? Number(latestReading.value).toFixed(1) : '--';
    
    // Status color based on thresholds if available
    let statusColor = 'text-emerald-500';
    let bgColor = 'bg-emerald-50 dark:bg-emerald-900/20';
    let pulseClass = '';

    if (!sensor.is_active) {
        statusColor = 'text-gray-400';
        bgColor = 'bg-gray-50 dark:bg-gray-800';
    } else if (latestReading) {
        pulseClass = 'animate-pulse';
    }

    const handleToggle = (checked: boolean) => {
        setIsProcessing(true);
        const isAdmin = auth.user.roles?.some((r: any) => r.name === 'admin');
        
        let toggleRoute = '';
        let routeParams = {};

        if (sensor.plant_id) {
            if (isAdmin) {
                toggleRoute = 'admin.sensors.toggle';
                routeParams = { sensor: sensor.id };
            } else {
                toggleRoute = 'member.plants.sensors.toggle';
                routeParams = { plant: sensor.plant_id, sensor: sensor.id };
            }
        } else {
            if (isAdmin) {
                toggleRoute = 'admin.sensors.toggle';
                routeParams = { sensor: sensor.id };
            }
        }

        if (toggleRoute) {
            router.post(route(toggleRoute, routeParams), {
                is_active: checked
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(`Capteur ${sensor.name} ${checked ? 'activé' : 'désactivé'}.`);
                },
                onError: () => {
                    toast.error("Erreur lors du changement de statut.");
                },
                onFinish: () => setIsProcessing(false)
            });
        } else {
            setIsProcessing(false);
        }
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {sensor.name}
                </CardTitle>
                <div className={`p-2 rounded-full ${bgColor} ${statusColor}`}>
                    <IconComponent className="w-4 h-4" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-baseline space-x-2">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {value}
                    </div>
                    <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {sensor.sensor_type?.unit}
                    </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                    <span className="truncate max-w-[120px]">
                        {latestReading ? new Date(latestReading.recorded_at).toLocaleTimeString() : 'Aucune donnée'}
                    </span>
                    <div className="flex items-center gap-2">
                        <Switch 
                            checked={sensor.is_active}
                            onCheckedChange={handleToggle}
                            disabled={isProcessing}
                            className="scale-75"
                        />
                        <span className="text-[10px] font-semibold text-gray-400">
                            {sensor.is_active ? 'Actif' : 'Inactif'}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
