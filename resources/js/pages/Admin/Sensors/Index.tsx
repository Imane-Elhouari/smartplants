import AdminLayout from '@/layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { User, Sensor, SensorType, Plant } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Activity, Plus, Link as LinkIcon, Unlink, Trash2, X, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import GlobalSearch from '@/components/GlobalSearch';

interface SensorWithRelations extends Sensor {
    sensor_type?: SensorType;
    plant?: Plant | null;
}

interface SensorsIndexProps {
    auth: { user: User };
    sensors: SensorWithRelations[];
    sensorTypes: SensorType[];
    plants: { id: number; name: string }[];
    filters?: { search?: string; type_id?: string };
}

export default function SensorsIndex({ auth, sensors, sensorTypes, plants, filters }: SensorsIndexProps) {
    const [showCreate, setShowCreate] = useState(false);
    const [assigningId, setAssigningId] = useState<number | null>(null);
    const [selectedPlant, setSelectedPlant] = useState('');

    const createForm = useForm({ sensor_type_id: '', name: '', is_active: true });

    const submitCreate = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post(route('admin.sensors.store'), {
            onSuccess: () => { createForm.reset(); setShowCreate(false); },
        });
    };

    const assign = (sensor: SensorWithRelations) => {
        if (!selectedPlant) return;
        router.post(route('admin.sensors.assign', sensor.id), { plant_id: selectedPlant }, {
            onSuccess: () => { setAssigningId(null); setSelectedPlant(''); },
        });
    };

    const unassign = (sensor: SensorWithRelations) => {
        if (!confirm(`Retirer "${sensor.name}" de la plante "${sensor.plant?.name}" ?`)) return;
        router.post(route('admin.sensors.unassign', sensor.id));
    };

    const toggleSensor = (sensor: SensorWithRelations, checked: boolean) => {
        router.post(route('admin.sensors.toggle', sensor.id), {
            is_active: checked
        }, {
            preserveScroll: true,
            onSuccess: () => toast.success(`Capteur ${sensor.name} ${checked ? 'activé' : 'désactivé'}.`)
        });
    };

    const destroy = (id: number) => {
        if (!confirm('Supprimer ce capteur ?')) return;
        router.delete(route('admin.sensors.destroy', id));
    };

    // Filter type label
    const selectedType = sensorTypes.find(t => String(t.id) === filters?.type_id);

    return (
        <AdminLayout user={auth.user} header="Stock de Capteurs">
            <Head title="Stock de Capteurs" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        Stock de Capteurs
                        {selectedType && <span className="text-emerald-600 font-semibold text-lg ml-2">({selectedType.icon} {selectedType.name})</span>}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Gérez les capteurs physiques, leur statut d'activation, et leur affectation.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <GlobalSearch routeName="admin.sensors.index" initialQuery={filters?.search} placeholder="Rechercher par nom, plante..." className="w-full sm:w-64" />
                    <Button onClick={() => setShowCreate(!showCreate)} className="bg-emerald-600 hover:bg-emerald-700 whitespace-nowrap">
                        <Plus className="w-4 h-4 mr-2" />
                        Nouveau capteur
                    </Button>
                </div>
            </div>

            {/* Create Form */}
            {showCreate && (
                <Card className="mb-6 border-emerald-200 shadow-md">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center justify-between">
                            Ajouter un capteur au pool
                            <button onClick={() => setShowCreate(false)}><X className="w-4 h-4" /></button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submitCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <Label>Type de capteur *</Label>
                                <Select value={createForm.data.sensor_type_id} onValueChange={v => createForm.setData('sensor_type_id', v)}>
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Sélectionner..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {sensorTypes.map(t => (
                                            <SelectItem key={t.id} value={String(t.id)}>{t.icon} {t.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="col-span-2">
                                <Label>Nom / Identifiant *</Label>
                                <Input value={createForm.data.name} onChange={e => createForm.setData('name', e.target.value)} placeholder="ex: Capteur-TMP-001" required className="mt-1" />
                            </div>
                            <div className="col-span-1 sm:col-span-3 flex justify-end gap-3">
                                <Button type="button" variant="ghost" onClick={() => setShowCreate(false)}>Annuler</Button>
                                <Button type="submit" disabled={createForm.processing} className="bg-emerald-600 hover:bg-emerald-700">
                                    <Check className="w-4 h-4 mr-2" />
                                    Ajouter au pool
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Vertically Stacked List (Table format) */}
            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Capteur</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Type de Capteur</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Plante Assignée</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Statut (Actif/Inactif)</th>
                                    <th className="text-right px-6 py-4 font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sensors.map(sensor => (
                                    <tr key={sensor.id} className="border-b hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-gray-900">
                                            {sensor.name}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <span className="mr-1.5 text-lg">{sensor.sensor_type?.icon}</span>
                                            {sensor.sensor_type?.name} ({sensor.sensor_type?.unit})
                                        </td>
                                        <td className="px-6 py-4">
                                            {sensor.plant_id ? (
                                                <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200" variant="outline">
                                                    🌿 {sensor.plant?.name}
                                                </Badge>
                                            ) : (
                                                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200" variant="outline">
                                                    Libre / En Stock
                                                </Badge>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Switch
                                                    checked={sensor.is_active}
                                                    onCheckedChange={(checked) => toggleSensor(sensor, checked)}
                                                />
                                                <span className={sensor.is_active ? 'text-emerald-600 font-medium' : 'text-gray-400'}>
                                                    {sensor.is_active ? 'Actif' : 'Inactif'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {assigningId === sensor.id ? (
                                                    <div className="flex items-center gap-2">
                                                        <Select value={selectedPlant} onValueChange={setSelectedPlant}>
                                                            <SelectTrigger className="h-8 w-40 text-xs">
                                                                <SelectValue placeholder="Plante..." />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {plants.map(p => (
                                                                    <SelectItem key={p.id} value={String(p.id)}>{p.name}</SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                        <Button size="sm" className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700" onClick={() => assign(sensor)} disabled={!selectedPlant}>
                                                            OK
                                                        </Button>
                                                        <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={() => setAssigningId(null)}>×</Button>
                                                    </div>
                                                ) : (
                                                    <>
                                                        {sensor.plant_id ? (
                                                            <Button size="sm" variant="outline" className="h-8 text-xs text-orange-600 border-orange-200 hover:bg-orange-50" onClick={() => unassign(sensor)}>
                                                                <Unlink className="w-3.5 h-3.5 mr-1" />
                                                                Désassigner
                                                            </Button>
                                                        ) : (
                                                            <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => { setAssigningId(sensor.id); setSelectedPlant(''); }}>
                                                                <LinkIcon className="w-3.5 h-3.5 mr-1" />
                                                                Assigner
                                                            </Button>
                                                        )}
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => destroy(sensor.id)}>
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {sensors.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12 text-gray-400">
                                            <Activity className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                            <p>Aucun capteur trouvé.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}

