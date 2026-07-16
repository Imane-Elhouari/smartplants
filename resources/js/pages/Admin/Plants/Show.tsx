import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Plant, Sensor, Actuator, PlantNotification, User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Edit, MapPin, Leaf, AlertTriangle, Activity, Zap, Bell, ArrowLeft } from 'lucide-react';
import HealthIndex from '@/components/HealthIndex';
import SensorCard from '@/components/SensorCard';
import ActuatorCard from '@/components/ActuatorCard';
import SensorChart from '@/components/SensorChart';
import { useState, useMemo } from 'react';
import { toast } from 'sonner';
import { useRealTimeSensor } from '@/hooks/useRealTime';

interface PlantShowProps {
    auth: { user: User };
    plant: Plant & {
        sensors: (Sensor & { readings?: any[] })[];
        actuators: Actuator[];
        notifications: PlantNotification[];
    };
}

export default function PlantShow({ auth, plant }: PlantShowProps) {
    const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(
        plant.sensors.length > 0 ? plant.sensors[0] : null
    );

    // Prepare initial readings for the hook
    const initialReadings = useMemo(() => {
        const dict: Record<number, any[]> = {};
        plant.sensors.forEach(s => {
            dict[s.id] = s.readings || [];
        });
        return dict;
    }, [plant.sensors]);

    // Listen for real-time readings
    const realTimeReadings = useRealTimeSensor(plant.id, initialReadings);

    // Merge real-time data back into the sensors for the UI
    const sensorsWithRealTime = plant.sensors.map(sensor => {
        const sensorReadings = realTimeReadings[sensor.id] || [];
        const latest = sensorReadings.length > 0 ? sensorReadings[sensorReadings.length - 1] : sensor.latest_reading;
        return {
            ...sensor,
            latest_reading: latest,
            readings: sensorReadings
        };
    });

    const unreadNotifications = plant.notifications.filter(n => !n.is_read);

    return (
        <AdminLayout user={auth.user} header={plant.name}>
            <Head title={plant.name} />

            {/* Back + Actions */}
            <div className="flex items-center justify-between mb-6">
                <Link href={route('admin.plants.index')} className="flex items-center text-sm text-gray-500 hover:text-gray-700">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Retour aux plantes
                </Link>
                <Button asChild variant="outline" size="sm">
                    <Link href={route('admin.plants.edit', plant.id)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Modifier
                    </Link>
                </Button>
            </div>

            {/* Plant Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                <Card className="lg:col-span-3">
                    <CardContent className="pt-6">
                        <div className="flex flex-col sm:flex-row items-start gap-6">
                            <div className="w-24 h-24 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                {plant.photo ? (
                                    <img src={plant.photo} alt={plant.name} className="w-24 h-24 object-cover rounded-xl" />
                                ) : (
                                    <Leaf className="w-12 h-12 text-emerald-500" />
                                )}
                            </div>
                            <div className="flex-1">
                                <h1 className="text-2xl font-bold text-gray-900">{plant.name}</h1>
                                <p className="text-gray-500 italic">{plant.species}</p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    <Badge variant="outline" className="flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {plant.location}
                                    </Badge>
                                    <Badge variant="outline" className="flex items-center gap-1 text-blue-600">
                                        <Activity className="w-3 h-3" />
                                        {plant.sensors?.length} capteur(s)
                                    </Badge>
                                    <Badge variant="outline" className="flex items-center gap-1 text-amber-600">
                                        <Zap className="w-3 h-3" />
                                        {plant.actuators?.length} actionneur(s)
                                    </Badge>
                                    {unreadNotifications.length > 0 && (
                                        <Badge variant="destructive" className="flex items-center gap-1">
                                            <Bell className="w-3 h-3" />
                                            {unreadNotifications.length} alerte(s)
                                        </Badge>
                                    )}
                                </div>
                                {plant.description && (
                                    <p className="text-sm text-gray-600 mt-3">{plant.description}</p>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="flex items-center justify-center">
                    <CardContent className="pt-6">
                        <p className="text-sm font-medium text-gray-500 text-center mb-3">Indice de santé</p>
                        <HealthIndex value={plant.health_index} size="large" />
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="sensors">
                <TabsList className="mb-6">
                    <TabsTrigger value="sensors" className="flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Capteurs ({plant.sensors?.length})
                    </TabsTrigger>
                    <TabsTrigger value="actuators" className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Actionneurs ({plant.actuators?.length})
                    </TabsTrigger>
                    <TabsTrigger value="history" className="flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        Historique
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        Alertes
                        {unreadNotifications.length > 0 && (
                            <span className="ml-1 px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">{unreadNotifications.length}</span>
                        )}
                    </TabsTrigger>
                </TabsList>

                {/* Sensors Tab */}
                <TabsContent value="sensors">
                    {sensorsWithRealTime.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {sensorsWithRealTime.map(sensor => (
                                <SensorCard key={sensor.id} sensor={sensor as Sensor} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">Aucun capteur configuré.</div>
                    )}
                </TabsContent>

                {/* Actuators Tab */}
                <TabsContent value="actuators">
                    {plant.actuators?.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {plant.actuators.map(actuator => (
                                <ActuatorCard key={actuator.id} actuator={actuator} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">Aucun actionneur configuré.</div>
                    )}
                </TabsContent>

                {/* History Tab */}
                <TabsContent value="history">
                    {sensorsWithRealTime.length > 0 ? (
                        <div className="space-y-6">
                            {/* Sensor selector */}
                            <div className="flex flex-wrap gap-2">
                                {sensorsWithRealTime.map(sensor => (
                                    <button
                                        key={sensor.id}
                                        onClick={() => setSelectedSensor(sensor as Sensor)}
                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                                            selectedSensor?.id === sensor.id
                                                ? 'text-white'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                        style={selectedSensor?.id === sensor.id ? { backgroundColor: sensor.sensor_type?.color || '#10b981' } : {}}
                                    >
                                        {sensor.name}
                                    </button>
                                ))}
                            </div>

                            {selectedSensor && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-base">
                                            {selectedSensor.name}
                                            <span className="ml-2 text-sm text-gray-500 font-normal">
                                                ({selectedSensor.sensor_type?.unit})
                                            </span>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <SensorChart
                                            readings={sensorsWithRealTime.find(s => s.id === selectedSensor.id)?.readings || []}
                                            unit={selectedSensor.sensor_type?.unit || ''}
                                            color={selectedSensor.sensor_type?.color || '#10b981'}
                                            sensorName={selectedSensor.name}
                                            minThreshold={(selectedSensor as any).alert_threshold?.min_threshold}
                                            maxThreshold={(selectedSensor as any).alert_threshold?.max_threshold}
                                        />
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">Aucun capteur pour afficher l'historique.</div>
                    )}
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications">
                    <div className="space-y-3">
                        {plant.notifications.map(notif => (
                            <div
                                key={notif.id}
                                className={`flex items-start gap-3 p-4 rounded-lg border ${
                                    notif.type === 'critical' ? 'bg-red-50 border-red-200' :
                                    notif.type === 'warning' ? 'bg-amber-50 border-amber-200' :
                                    'bg-blue-50 border-blue-200'
                                } ${!notif.is_read ? 'opacity-100' : 'opacity-60'}`}
                            >
                                <AlertTriangle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                                    notif.type === 'critical' ? 'text-red-500' :
                                    notif.type === 'warning' ? 'text-amber-500' :
                                    'text-blue-500'
                                }`} />
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <p className="font-medium text-sm">{notif.title}</p>
                                        <span className="text-xs text-gray-400">
                                            {new Date(notif.created_at).toLocaleString('fr-FR')}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                                </div>
                                {!notif.is_read && (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => router.post(route('admin.notifications.read', notif.id), {}, { preserveScroll: true })}
                                        className="text-xs"
                                    >
                                        Lu
                                    </Button>
                                )}
                            </div>
                        ))}
                        {plant.notifications.length === 0 && (
                            <div className="text-center py-12 text-gray-400">Aucune alerte pour cette plante.</div>
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </AdminLayout>
    );
}
