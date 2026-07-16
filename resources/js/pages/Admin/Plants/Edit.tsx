import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Plant, User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';

interface EditPlantProps {
    auth: { user: User };
    plant: Plant;
    users: { id: number; name: string; email: string }[];
}

export default function EditPlant({ auth, plant, users }: EditPlantProps) {
    const { data, setData, patch, processing, errors } = useForm({
        name: plant.name,
        species: plant.species,
        description: plant.description || '',
        location: plant.location,
        owner_id: String(plant.owner_id),
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        patch(route('admin.plants.update', plant.id));
    };

    return (
        <AdminLayout user={auth.user} header={`Modifier : ${plant.name}`}>
            <Head title={`Modifier ${plant.name}`} />

            <div className="max-w-2xl mx-auto">
                <Link href={route('admin.plants.show', plant.id)} className="flex items-center text-sm text-gray-500 hover:text-gray-700 mb-6">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Retour à la plante
                </Link>

                <Card>
                    <CardHeader>
                        <CardTitle>Modifier les informations</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <Label htmlFor="name">Nom *</Label>
                                    <Input id="name" value={data.name} onChange={e => setData('name', e.target.value)} className="mt-1" />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="species">Espèce *</Label>
                                    <Input id="species" value={data.species} onChange={e => setData('species', e.target.value)} className="mt-1" />
                                    {errors.species && <p className="text-red-500 text-xs mt-1">{errors.species}</p>}
                                </div>
                            </div>
                            <div>
                                <Label htmlFor="location">Emplacement *</Label>
                                <Input id="location" value={data.location} onChange={e => setData('location', e.target.value)} className="mt-1" />
                                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                            </div>
                            <div>
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    rows={3}
                                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <Label>Propriétaire *</Label>
                                <Select value={data.owner_id} onValueChange={v => setData('owner_id', v)}>
                                    <SelectTrigger className="mt-1">
                                        <SelectValue placeholder="Choisir un membre..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {users.map(u => (
                                            <SelectItem key={u.id} value={String(u.id)}>
                                                {u.name} ({u.email})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="submit" disabled={processing} className="bg-emerald-600 hover:bg-emerald-700">
                                    {processing ? 'Mise à jour...' : 'Enregistrer'}
                                </Button>
                                <Button type="button" variant="outline" asChild>
                                    <Link href={route('admin.plants.show', plant.id)}>Annuler</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
