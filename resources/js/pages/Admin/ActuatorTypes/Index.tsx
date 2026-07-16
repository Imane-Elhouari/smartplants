import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { User, ActuatorType } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Zap, Plus, Pencil, Trash2, X, Check, Eye } from 'lucide-react';
import { useState } from 'react';
import GlobalSearch from '@/components/GlobalSearch';

interface ActuatorTypeExtended extends ActuatorType {
    actuators_count: number;
}

interface ActuatorTypesIndexProps {
    auth: { user: User };
    actuatorTypes: ActuatorTypeExtended[];
}

const EMPTY = { name: '', description: '', icon: '⚡', is_active: true };

export default function ActuatorTypesIndex({ auth, actuatorTypes }: ActuatorTypesIndexProps) {
    const [showCreate, setShowCreate] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const createForm = useForm({ ...EMPTY });
    const editForm = useForm({ ...EMPTY });

    const startEdit = (type: ActuatorTypeExtended) => {
        editForm.setData({
            name: type.name,
            description: type.description ?? '',
            icon: type.icon ?? '⚡',
            is_active: type.is_active,
        } as any);
        setEditingId(type.id);
    };

    const submitCreate = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post(route('admin.actuator-types.store'), {
            onSuccess: () => { createForm.reset(); setShowCreate(false); },
        });
    };

    const submitEdit = (e: React.FormEvent, id: number) => {
        e.preventDefault();
        editForm.put(route('admin.actuator-types.update', id), {
            onSuccess: () => setEditingId(null),
        });
    };

    const destroy = (id: number) => {
        if (!confirm("Supprimer ce type d'actionneur ?")) return;
        router.delete(route('admin.actuator-types.destroy', id));
    };

    return (
        <AdminLayout user={auth.user} header="Types d'Actionneurs">
            <Head title="Types d'Actionneurs" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Types d'Actionneurs</h2>
                    <p className="text-sm text-gray-500 mt-1">Gérez les types d'actionneurs disponibles dans le système.</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <GlobalSearch routeName="admin.actuator-types.index" initialQuery={(auth as any).filters?.search} placeholder="Rechercher un type..." className="w-full sm:w-64" />
                    <Button onClick={() => setShowCreate(!showCreate)} className="bg-emerald-600 hover:bg-emerald-700 whitespace-nowrap">
                        <Plus className="w-4 h-4 mr-2" />
                        Nouveau type
                    </Button>
                </div>
            </div>

            {/* Create Form */}
            {showCreate && (
                <Card className="mb-6 border-emerald-200 shadow-md">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center justify-between">
                            Créer un type d'actionneur
                            <button onClick={() => setShowCreate(false)}><X className="w-4 h-4" /></button>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submitCreate} className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div>
                                <Label>Icône</Label>
                                <Input value={createForm.data.icon} onChange={e => createForm.setData('icon', e.target.value)} placeholder="⚡" className="mt-1" />
                            </div>
                            <div className="col-span-2">
                                <Label>Nom *</Label>
                                <Input value={createForm.data.name} onChange={e => createForm.setData('name', e.target.value)} placeholder="ex: Pompe à eau" required className="mt-1" />
                                {createForm.errors.name && <p className="text-red-500 text-xs mt-1">{createForm.errors.name}</p>}
                            </div>
                            <div className="col-span-2 sm:col-span-3">
                                <Label>Description</Label>
                                <Input value={createForm.data.description} onChange={e => createForm.setData('description', e.target.value)} placeholder="Description optionnelle" className="mt-1" />
                            </div>
                            <div className="flex items-center gap-3 col-span-2 sm:col-span-3">
                                <Switch checked={createForm.data.is_active as boolean} onCheckedChange={v => createForm.setData('is_active', v)} />
                                <Label>Actif</Label>
                            </div>
                            <div className="col-span-2 sm:col-span-3 flex justify-end gap-3">
                                <Button type="button" variant="ghost" onClick={() => setShowCreate(false)}>Annuler</Button>
                                <Button type="submit" disabled={createForm.processing} className="bg-emerald-600 hover:bg-emerald-700">
                                    <Check className="w-4 h-4 mr-2" />
                                    Créer
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* List */}
            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Type d'Actionneur</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Description</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Statut</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Stock</th>
                                    <th className="text-right px-6 py-4 font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {actuatorTypes.map(type => (
                                    <tr key={type.id} className={`border-b hover:bg-gray-50/50 transition-colors ${!type.is_active ? 'opacity-60 bg-gray-50/20' : ''}`}>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {editingId === type.id ? (
                                                <form onSubmit={e => submitEdit(e, type.id)} className="space-y-3 max-w-md">
                                                    <div className="flex gap-2">
                                                        <Input value={editForm.data.icon} onChange={e => editForm.setData('icon', e.target.value)} className="w-16 h-8 text-xs" placeholder="⚡" />
                                                        <Input value={editForm.data.name} onChange={e => editForm.setData('name', e.target.value)} required placeholder="Nom" className="flex-1 h-8 text-xs" />
                                                    </div>
                                                    <Input value={editForm.data.description} onChange={e => editForm.setData('description', e.target.value)} placeholder="Description" className="h-8 text-xs" />
                                                    <div className="flex items-center gap-2">
                                                        <Switch checked={editForm.data.is_active as boolean} onCheckedChange={v => editForm.setData('is_active', v)} />
                                                        <Label className="text-xs">Actif</Label>
                                                    </div>
                                                    <div className="flex gap-2 justify-end">
                                                        <Button type="button" size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setEditingId(null)}>Annuler</Button>
                                                        <Button type="submit" size="sm" disabled={editForm.processing} className="bg-emerald-600 hover:bg-emerald-700 h-7 text-xs">Sauvegarder</Button>
                                                    </div>
                                                </form>
                                            ) : (
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xl p-1 bg-gray-100 rounded">{type.icon || '⚡'}</span>
                                                    <span className="font-semibold">{type.name}</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                                            {editingId !== type.id && type.description}
                                        </td>
                                        <td className="px-6 py-4">
                                            {editingId !== type.id && (
                                                <Badge variant={type.is_active ? 'default' : 'secondary'} className={type.is_active ? 'bg-emerald-100 text-emerald-700' : ''}>
                                                    {type.is_active ? 'Actif' : 'Inactif'}
                                                </Badge>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 font-medium">
                                            {editingId !== type.id && (
                                                <span>{type.actuators_count} </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {editingId !== type.id && (
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <Button asChild size="sm" variant="outline" className="h-8 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50">
                                                        <Link href={route('admin.actuators.index', { type_id: type.id })}>
                                                            <Eye className="w-3.5 h-3.5 mr-1" />
                                                            Voir stock
                                                        </Link>
                                                    </Button>
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-gray-500" onClick={() => startEdit(type)}>
                                                        <Pencil className="w-3.5 h-3.5" />
                                                    </Button>
                                                    <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => destroy(type.id)}>
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </Button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}

                                {actuatorTypes.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12 text-gray-400">
                                            <Zap className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                            <p>Aucun type d'actionneur trouvé.</p>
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

