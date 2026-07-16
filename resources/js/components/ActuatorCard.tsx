import { Actuator } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import * as LucideIcons from 'lucide-react';
import { Zap } from 'lucide-react';
import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import { toast } from 'sonner';

interface ActuatorCardProps {
    actuator: Actuator;
}

export default function ActuatorCard({ actuator }: ActuatorCardProps) {
    const [isProcessing, setIsProcessing] = useState(false);
    const { auth } = usePage().props as any;
    
    // Dynamically render icon
    const iconName = actuator.actuator_type?.icon || 'Zap';
    // @ts-ignore
    const IconComponent = LucideIcons[iconName.charAt(0).toUpperCase() + iconName.slice(1).replace(/-./g, x=>x[1].toUpperCase())] || Zap;

    const handleToggle = (checked: boolean) => {
        setIsProcessing(true);
        const isAdmin = auth.user.roles?.some((r: any) => r.name === 'admin');
        
        let toggleRoute = '';
        let routeParams = {};

        if (actuator.plant_id) {
            if (isAdmin) {
                toggleRoute = 'admin.actuators.toggle';
                routeParams = { actuator: actuator.id };
            } else {
                toggleRoute = 'member.plants.actuators.toggle';
                routeParams = { plant: actuator.plant_id, actuator: actuator.id };
            }
        } else {
            if (isAdmin) {
                toggleRoute = 'admin.actuators.toggle';
                routeParams = { actuator: actuator.id };
            }
        }

        if (toggleRoute) {
            router.post(route(toggleRoute, routeParams), {
                state: checked
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(`${actuator.name} a été ${checked ? 'activé' : 'désactivé'}.`);
                },
                onError: () => {
                    toast.error("Erreur lors du changement d'état.");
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
                    {actuator.name}
                </CardTitle>
                <div className={`p-2 rounded-full ${actuator.state ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-800'}`}>
                    <IconComponent className="w-4 h-4" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between mt-2">
                    <div className="flex flex-col">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                            {actuator.state ? 'ON' : 'OFF'}
                        </span>
                        {actuator.last_toggled_at && (
                            <span className="text-xs text-gray-500 mt-1">
                                Dernier: {new Date(actuator.last_toggled_at).toLocaleTimeString()}
                            </span>
                        )}
                    </div>
                    
                    <Switch 
                        checked={actuator.state}
                        onCheckedChange={handleToggle}
                        disabled={isProcessing}
                        className={actuator.state ? 'data-[state=checked]:bg-emerald-500' : ''}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
