import AdminLayout from '@/layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { User, Actuator, ActuatorType, Plant } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Zap, Plus, Link as LinkIcon, Unlink, Trash2, X, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import GlobalSearch from '@/components/GlobalSearch';

interface ActuatorWithRelations extends Actuator {
    actuator_type?: ActuatorType;
    plant?: Plant | null;
}

interface ActuatorsIndexProps {
    auth: { user: User };
    actuators: ActuatorWithRelations[];
    actuatorTypes: ActuatorType[];
    plants: { id: number; name: string }[];
    filters?: { search?: string; type_id?: string };
}

export default function ActuatorsIndex({ auth, actuators, actuatorTypes, plants, filters }: ActuatorsIndexProps) {
    const [showCreate, setShowCreate] = useState(false);
    const [assigningId, setAssigningId] = useState<number | null>(null);
    const [selectedPlant, setSelectedPlant] = useState('');

    const createForm = useForm({ actuator_type_id: '', name: '', description: '' });

    const submitCreate = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post(route('admin.actuators.store'), {
            onSuccess: () => { createForm.reset(); setShowCreate(false); },
        });
    };

    const assign = (actuator: ActuatorWithRelations) => {
        if (!selectedPlant) return;
        router.post(route('admin.actuators.assign', actuator.id), { plant_id: selectedPlant }, {
            onSuccess: () => { setAssigningId(null); setSelectedPlant(''); },
        });
    };

    const unassign = (actuator: ActuatorWithRelations) => {
        if (!confirm(`Retirer "${actuator.name}" de la plante "${actuator.plant?.name}" ?`)) return;
        router.post(route('admin.actuators.unassign', actuator.id));
    };

    const toggleActuator = (actuator: ActuatorWithRelations, checked: boolean) => {
        router.post(route('admin.actuators.toggle', actuator.id), {
            state: checked
        }, {
            preserveScroll: true,
            onSuccess: () => toast.success(`Actionneur ${actuator.name} ${checked ? 'activé (ON)' : 'désactivé (OFF)'}.`)
        });
    };

    const destroy = (id: number) => {
        if (!confirm("Supprimer cet actionneur ?")) return;
        router.delete(route('admin.actuators.destroy', id));
    };

    // Filter type label
    const selectedType = actuatorTypes.find(t => String(t.id) === filters?.type_id);

    return (
        <AdminLayout user={auth.user} header="Stock d'Actionneurs">
            <Head title="Stock d'Actionneurs" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                        Stock d'Actionneurs
                        {selectedType && <span className="text-emerald-600 font-semibold text-lg ml-2">({selectedType.icon} {selectedType.name})</span>}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Gérez les actionneurs physiques, leur état (ON/OFF), et leur affectation.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <GlobalSearch routeName="admin.actuators.index" initialQuery={filters?.search} placeholder="Rechercher par nom, plante..." className="w-full sm:w-64" />
                    <Button onClick={() => setShowCreate(!showCreate)} className="bg-emerald-600 hover:bg-emerald-700 whitespace-nowrap">
                        <Plus className="w-4 h-4 mr-2" />
                        Nouvel actionneur
                    </Button>
                </div>
            </div>

            {/* Create Form */}
            {showCreate && (
                <Card className="mb-6 border-emerald-200 shadow-md">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center justify-between">
                            Ajouter un actionneur au pool
                            <button onClick={() => setShowCreate(false)}><X className="w-4 h-4" /></button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submitCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <Label>Type d'actionneur *</Label>
                                <Select value={createForm.data.actuator_type_id} onValueChange={v => createForm.setData('actuator_type_id', v)}>
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Sélectionner..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {actuatorTypes.map(t => (
                                            <SelectItem key={t.id} value={String(t.id)}>{t.icon} {t.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label>Nom / Identifiant *</Label>
                                <Input value={createForm.data.name} onChange={e => createForm.setData('name', e.target.value)} placeholder="ex: Pompe-001" required className="mt-1" />
                            </div>
                            <div>
                                <Label>Description</Label>
                                <Input value={createForm.data.description} onChange={e => createForm.setData('description', e.target.value)} placeholder="Optionnel" className="mt-1" />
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
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Actionneur</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Type d'Actionneur</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Plante Assignée</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">État (ON/OFF)</th>
                                    <th className="text-right px-6 py-4 font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {actuators.map(actuator => (
                                    <tr key={actuator.id} className="border-b hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-gray-900">
                                            <div>
                                                <p className="font-medium text-gray-900">{actuator.name}</p>
                                                {actuator.description && <p className="text-xs text-gray-500 font-normal">{actuator.description}</p>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <span className="mr-1.5 text-lg">{actuator.actuator_type?.icon}</span>
                                            {actuator.actuator_type?.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            {actuator.plant_id ? (
                                                <Badge className="bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-200" variant="outline">
                                                    🌿 {actuator.plant?.name}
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
                                                    checked={actuator.state}
                                                    onCheckedChange={(checked) => toggleActuator(actuator, checked)}
                                                />
                                                <span className={actuator.state ? 'text-amber-600 font-medium' : 'text-gray-400'}>
                                                    {actuator.state ? 'ON' : 'OFF'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {assigningId === actuator.id ? (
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
                                                        <Button size="sm" className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700" onClick={() => assign(actuator)} disabled={!selectedPlant}>
                                                            OK
                                                        </Button>
                                                        <Button size="sm" variant="ghost" className="h-8 text-xs" onClick={() => setAssigningId(null)}>×</Button>
                                                    </div>
                                                ) : (
                                                    <>
                                                        {actuator.plant_id ? (
                                                            <Button size="sm" variant="outline" className="h-8 text-xs text-orange-600 border-orange-200 hover:bg-orange-50" onClick={() => unassign(actuator)}>
                                                                <Unlink className="w-3.5 h-3.5 mr-1" />
                                                                Désassigner
                                                            </Button>
                                                        ) : (
                                                            <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => { setAssigningId(actuator.id); setSelectedPlant(''); }}>
                                                                <LinkIcon className="w-3.5 h-3.5 mr-1" />
                                                                Assigner
                                                            </Button>
                                                        )}
                                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => destroy(actuator.id)}>
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {actuators.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12 text-gray-400">
                                            <Zap className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                            <p>Aucun actionneur trouvé.</p>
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

