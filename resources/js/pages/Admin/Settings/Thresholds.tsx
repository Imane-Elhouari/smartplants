import AdminLayout from '@/layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Settings, Edit2, Save, Activity } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface AlertThreshold {
    id: number;
    min_threshold: number | null;
    max_threshold: number | null;
    sensor: {
        id: number;
        name: string;
        plant: { name: string };
        sensor_type: { name: string; unit: string; color: string };
    };
}

interface ThresholdsProps {
    auth: { user: User };
    thresholds: AlertThreshold[];
}

function ThresholdRow({ threshold }: { threshold: AlertThreshold }) {
    const [editing, setEditing] = useState(false);
    const [min, setMin] = useState(String(threshold.min_threshold ?? ''));
    const [max, setMax] = useState(String(threshold.max_threshold ?? ''));

    const save = () => {
        router.put(route('admin.thresholds.update', threshold.id), {
            min_threshold: min !== '' ? parseFloat(min) : null,
            max_threshold: max !== '' ? parseFloat(max) : null,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`Seuils mis à jour pour ${threshold.sensor.name}`);
                setEditing(false);
            },
        });
    };

    return (
        <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3 min-w-0">
                <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: threshold.sensor.sensor_type?.color || '#10b981' }}
                />
                <div className="min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{threshold.sensor.name}</p>
                    <p className="text-xs text-gray-500">{threshold.sensor.plant?.name} · {threshold.sensor.sensor_type?.name}</p>
                </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
                {editing ? (
                    <>
                        <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-500">Min</span>
                            <Input
                                type="number"
                                value={min}
                                onChange={e => setMin(e.target.value)}
                                className="w-20 h-8 text-sm"
                                placeholder="—"
                            />
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-500">Max</span>
                            <Input
                                type="number"
                                value={max}
                                onChange={e => setMax(e.target.value)}
                                className="w-20 h-8 text-sm"
                                placeholder="—"
                            />
                        </div>
                        <span className="text-xs text-gray-400">{threshold.sensor.sensor_type?.unit}</span>
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 h-8" onClick={save}>
                            <Save className="w-3 h-3 mr-1" />
                            Sauver
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8" onClick={() => setEditing(false)}>
                            Annuler
                        </Button>
                    </>
                ) : (
                    <>
                        <div className="flex items-center gap-2 text-sm">
                            <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                                Min: {threshold.min_threshold ?? '—'} {threshold.sensor.sensor_type?.unit}
                            </Badge>
                            <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">
                                Max: {threshold.max_threshold ?? '—'} {threshold.sensor.sensor_type?.unit}
                            </Badge>
                        </div>
                        <Button size="sm" variant="ghost" className="h-8" onClick={() => setEditing(true)}>
                            <Edit2 className="w-3 h-3 mr-1" />
                            Modifier
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
}

export default function ThresholdsIndex({ auth, thresholds }: ThresholdsProps) {
    return (
        <AdminLayout user={auth.user} header="Seuils d'alertes">
            <Head title="Configuration des seuils" />

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Settings className="w-6 h-6 text-emerald-600" />
                    Seuils d'alertes des capteurs
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    Configurez les valeurs minimales et maximales qui déclenchent une alerte critique.
                </p>
            </div>

            <Card>
                <CardHeader className="border-b border-gray-100">
                    <CardTitle className="text-base flex items-center gap-2">
                        <Activity className="w-4 h-4 text-emerald-600" />
                        {thresholds.length} seuil(s) configuré(s)
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                    <div className="space-y-3">
                        {thresholds.map(t => (
                            <ThresholdRow key={t.id} threshold={t} />
                        ))}
                        {thresholds.length === 0 && (
                            <div className="text-center py-12 text-gray-400">
                                <Settings className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>Aucun seuil configuré.</p>
                                <p className="text-sm mt-1">Les seuils sont créés depuis la fiche d'une plante → capteur.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
