import MemberLayout from '@/layouts/MemberLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Plant, Sensor, Actuator, PlantNotification, User, SensorType, ActuatorType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, Leaf, Bell, Activity, Zap, ArrowLeft, AlertTriangle, Plus, Minus, Settings } from 'lucide-react';
import HealthIndex from '@/components/HealthIndex';
import SensorCard from '@/components/SensorCard';
import ActuatorCard from '@/components/ActuatorCard';
import SensorChart from '@/components/SensorChart';
import { useState, useMemo } from 'react';
import { useRealTimeSensor } from '@/hooks/useRealTime';

interface AvailableSensor extends Sensor {
    sensor_type?: SensorType;
}

interface AvailableActuator extends Actuator {
    actuator_type?: ActuatorType;
}

interface MemberPlantShowProps {
    auth: { user: User };
    plant: Plant & {
        sensors: (Sensor & { readings?: any[] })[];
        actuators: Actuator[];
        notifications: PlantNotification[];
    };
    availableSensors: AvailableSensor[];
    availableActuators: AvailableActuator[];
}

export default function MemberPlantShow({ auth, plant, availableSensors, availableActuators }: MemberPlantShowProps) {
    const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(
        plant.sensors.length > 0 ? plant.sensors[0] : null
    );
    const [showSensorPicker, setShowSensorPicker] = useState(false);
    const [showActuatorPicker, setShowActuatorPicker] = useState(false);

    const initialReadings = useMemo(() => {
        const dict: Record<number, any[]> = {};
        plant.sensors.forEach(s => {
            dict[s.id] = s.readings || [];
        });
        return dict;
    }, [plant.sensors]);

    const realTimeReadings = useRealTimeSensor(plant.id, initialReadings);

    const sensorsWithRealTime = plant.sensors.map(sensor => {
        const sensorReadings = realTimeReadings[sensor.id] || [];
        const latest = sensorReadings.length > 0 ? sensorReadings[sensorReadings.length - 1] : sensor.latest_reading;
        return { ...sensor, latest_reading: latest, readings: sensorReadings };
    });

    const unreadNotifications = plant.notifications.filter(n => !n.is_read);

    const attachSensor = (sensorId: number) => {
        router.post(route('member.plants.sensors.attach', { plant: plant.id, sensor: sensorId }), {}, { preserveScroll: true });
        setShowSensorPicker(false);
    };

    const detachSensor = (sensorId: number) => {
        if (!confirm('Retirer ce capteur de votre plante ?')) return;
        router.delete(route('member.plants.sensors.detach', { plant: plant.id, sensor: sensorId }), { preserveScroll: true } as any);
    };

    const attachActuator = (actuatorId: number) => {
        router.post(route('member.plants.actuators.attach', { plant: plant.id, actuator: actuatorId }), {}, { preserveScroll: true });
        setShowActuatorPicker(false);
    };

    const detachActuator = (actuatorId: number) => {
        if (!confirm('Retirer cet actionneur de votre plante ?')) return;
        router.delete(route('member.plants.actuators.detach', { plant: plant.id, actuator: actuatorId }), { preserveScroll: true } as any);
    };

    return (
        <MemberLayout user={auth.user} header={plant.name}>
            <Head title={plant.name} />

            <Link href={route('member.dashboard')} className="flex items-center text-sm text-gray-500 hover:text-gray-700 mb-6">
                <ArrowLeft className="w-4 h-4 mr-1" />
                Retour à mon tableau de bord
            </Link>

            {/* Plant Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                <Card className="lg:col-span-3">
                    <CardContent className="pt-6">
                        <div className="flex items-start gap-6">
                            <div className="w-20 h-20 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                {plant.photo ? (
                                    <img src={plant.photo} alt={plant.name} className="w-20 h-20 object-cover rounded-xl" />
                                ) : (
                                    <Leaf className="w-10 h-10 text-emerald-500" />
                                )}
                            </div>
                            <div className="flex-1">
                                <h1 className="text-xl font-bold text-gray-900">{plant.name}</h1>
                                <p className="text-gray-400 text-sm italic">{plant.species}</p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    <Badge variant="outline" className="flex items-center gap-1">
                                        <MapPin className="w-3 h-3" />
                                        {plant.location}
                                    </Badge>
                                    <Badge variant="outline" className="flex items-center gap-1 text-blue-600">
                                        <Activity className="w-3 h-3" />
                                        {plant.sensors?.length} capteur(s)
                                    </Badge>
                                    <Badge variant="outline" className="flex items-center gap-1 text-purple-600">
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
                        <p className="text-sm font-medium text-gray-500 text-center mb-3">Santé</p>
                        <HealthIndex value={plant.health_index} size="large" />
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="sensors">
                <TabsList className="mb-6">
                    <TabsTrigger value="sensors">
                        Capteurs ({plant.sensors?.length})
                    </TabsTrigger>
                    <TabsTrigger value="actuators">
                        Actionneurs ({plant.actuators?.length})
                    </TabsTrigger>
                    <TabsTrigger value="history">
                        Historique
                    </TabsTrigger>
                    <TabsTrigger value="alerts">
                        Alertes
                        {unreadNotifications.length > 0 && (
                            <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-red-500 text-white rounded-full">{unreadNotifications.length}</span>
                        )}
                    </TabsTrigger>
                    <TabsTrigger value="manage">
                        <Settings className="w-4 h-4 mr-1" />
                        Gérer
                    </TabsTrigger>
                </TabsList>

                {/* Sensors */}
                <TabsContent value="sensors">
                    {sensorsWithRealTime.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {sensorsWithRealTime.map(sensor => (
                                <SensorCard key={sensor.id} sensor={sensor as Sensor} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">
                            <Activity className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                            <p>Aucun capteur. Allez dans l'onglet "Gérer" pour en ajouter.</p>
                        </div>
                    )}
                </TabsContent>

                {/* Actuators */}
                <TabsContent value="actuators">
                    {plant.actuators?.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {plant.actuators.map(actuator => (
                                <ActuatorCard key={actuator.id} actuator={actuator} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-400">
                            <Zap className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                            <p>Aucun actionneur. Allez dans l'onglet "Gérer" pour en ajouter.</p>
                        </div>
                    )}
                </TabsContent>

                {/* History */}
                <TabsContent value="history">
                    {sensorsWithRealTime.length > 0 ? (
                        <div className="space-y-4">
                            <div className="flex flex-wrap gap-2">
                                {sensorsWithRealTime.map(sensor => (
                                    <button
                                        key={sensor.id}
                                        onClick={() => setSelectedSensor(sensor as Sensor)}
                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                                            selectedSensor?.id === sensor.id ? 'text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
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
                                            <span className="ml-2 text-sm text-gray-500 font-normal">({selectedSensor.sensor_type?.unit})</span>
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

                {/* Alerts */}
                <TabsContent value="alerts">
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
                                    notif.type === 'warning' ? 'text-amber-500' : 'text-blue-500'
                                }`} />
                                <div className="flex-1">
                                    <div className="flex items-center justify-between flex-wrap gap-2">
                                        <p className="font-medium text-sm">{notif.title}</p>
                                        <span className="text-xs text-gray-400">{new Date(notif.created_at).toLocaleString('fr-FR')}</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                                </div>
                                {!notif.is_read && (
                                    <Button size="sm" variant="ghost" className="text-xs"
                                        onClick={() => router.post(route('member.notifications.read', notif.id), {}, { preserveScroll: true })}>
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

                {/* Manage Devices */}
                <TabsContent value="manage">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Sensors management */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-blue-500" />
                                    Capteurs de cette plante ({plant.sensors?.length})
                                </h3>
                                {availableSensors.length > 0 && (
                                    <Button size="sm" variant="outline" onClick={() => setShowSensorPicker(!showSensorPicker)} className="text-xs">
                                        <Plus className="w-3 h-3 mr-1" />
                                        Ajouter
                                    </Button>
                                )}
                            </div>

                            {/* Sensor picker */}
                            {showSensorPicker && (
                                <Card className="mb-4 border-blue-200">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm">Capteurs disponibles</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        {availableSensors.map(s => (
                                            <div key={s.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 hover:bg-blue-50 transition-colors">
                                                <div>
                                                    <p className="text-sm font-medium">{s.name}</p>
                                                    <p className="text-xs text-gray-500">{s.sensor_type?.icon} {s.sensor_type?.name} ({s.sensor_type?.unit})</p>
                                                </div>
                                                <Button size="sm" className="h-7 text-xs bg-blue-600 hover:bg-blue-700" onClick={() => attachSensor(s.id)}>
                                                    <Plus className="w-3 h-3 mr-1" />
                                                    Ajouter
                                                </Button>
                                            </div>
                                        ))}
                                        {availableSensors.length === 0 && (
                                            <p className="text-sm text-gray-400 text-center py-2">Aucun capteur disponible.</p>
                                        )}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Current sensors */}
                            <div className="space-y-2">
                                {plant.sensors?.map(sensor => (
                                    <div key={sensor.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-white">
                                        <div>
                                            <p className="text-sm font-medium">{sensor.name}</p>
                                            <p className="text-xs text-gray-500">{(sensor as any).sensor_type?.icon} {(sensor as any).sensor_type?.name}</p>
                                        </div>
                                        <Button size="sm" variant="ghost" className="h-7 text-xs text-red-500 hover:bg-red-50" onClick={() => detachSensor(sensor.id)}>
                                            <Minus className="w-3 h-3 mr-1" />
                                            Retirer
                                        </Button>
                                    </div>
                                ))}
                                {(plant.sensors?.length ?? 0) === 0 && (
                                    <p className="text-sm text-gray-400 text-center py-4">Aucun capteur sur cette plante.</p>
                                )}
                            </div>
                        </div>

                        {/* Actuators management */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-purple-500" />
                                    Actionneurs de cette plante ({plant.actuators?.length})
                                </h3>
                                {availableActuators.length > 0 && (
                                    <Button size="sm" variant="outline" onClick={() => setShowActuatorPicker(!showActuatorPicker)} className="text-xs">
                                        <Plus className="w-3 h-3 mr-1" />
                                        Ajouter
                                    </Button>
                                )}
                            </div>

                            {/* Actuator picker */}
                            {showActuatorPicker && (
                                <Card className="mb-4 border-purple-200">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm">Actionneurs disponibles</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                        {availableActuators.map(a => (
                                            <div key={a.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 hover:bg-purple-50 transition-colors">
                                                <div>
                                                    <p className="text-sm font-medium">{a.name}</p>
                                                    <p className="text-xs text-gray-500">{a.actuator_type?.icon} {a.actuator_type?.name}</p>
                                                </div>
                                                <Button size="sm" className="h-7 text-xs bg-purple-600 hover:bg-purple-700" onClick={() => attachActuator(a.id)}>
                                                    <Plus className="w-3 h-3 mr-1" />
                                                    Ajouter
                                                </Button>
                                            </div>
                                        ))}
                                        {availableActuators.length === 0 && (
                                            <p className="text-sm text-gray-400 text-center py-2">Aucun actionneur disponible.</p>
                                        )}
                                    </CardContent>
                                </Card>
                            )}

                            {/* Current actuators */}
                            <div className="space-y-2">
                                {plant.actuators?.map(actuator => (
                                    <div key={actuator.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-white">
                                        <div>
                                            <p className="text-sm font-medium">{actuator.name}</p>
                                            <p className="text-xs text-gray-500">{actuator.actuator_type?.icon} {actuator.actuator_type?.name}</p>
                                        </div>
                                        <Button size="sm" variant="ghost" className="h-7 text-xs text-red-500 hover:bg-red-50" onClick={() => detachActuator(actuator.id)}>
                                            <Minus className="w-3 h-3 mr-1" />
                                            Retirer
                                        </Button>
                                    </div>
                                ))}
                                {(plant.actuators?.length ?? 0) === 0 && (
                                    <p className="text-sm text-gray-400 text-center py-4">Aucun actionneur sur cette plante.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </MemberLayout>
    );
}
