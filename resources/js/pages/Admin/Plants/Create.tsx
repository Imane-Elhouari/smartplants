import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';

interface CreatePlantProps {
    auth: { user: User };
    users: { id: number; name: string; email: string }[];
}

export default function CreatePlant({ auth, users }: CreatePlantProps) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        species: '',
        description: '',
        location: '',
        owner_id: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('admin.plants.store'));
    };

    return (
        <AdminLayout user={auth.user} header="Ajouter une plante">
            <Head title="Nouvelle plante" />

            <div className="max-w-2xl mx-auto">
                <Link href={route('admin.plants.index')} className="flex items-center text-sm text-gray-500 hover:text-gray-700 mb-6">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Retour aux plantes
                </Link>

                <Card>
                    <CardHeader>
                        <CardTitle>Informations de la plante</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <Label htmlFor="name">Nom *</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        placeholder="Ex: Monstera Deliciosa"
                                        className="mt-1"
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <Label htmlFor="species">Espèce *</Label>
                                    <Input
                                        id="species"
                                        value={data.species}
                                        onChange={e => setData('species', e.target.value)}
                                        placeholder="Ex: Monstera"
                                        className="mt-1"
                                    />
                                    {errors.species && <p className="text-red-500 text-xs mt-1">{errors.species}</p>}
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="location">Emplacement *</Label>
                                <Input
                                    id="location"
                                    value={data.location}
                                    onChange={e => setData('location', e.target.value)}
                                    placeholder="Ex: Salon, Bureau, Balcon..."
                                    className="mt-1"
                                />
                                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                            </div>

                            <div>
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    placeholder="Description optionnelle..."
                                    rows={3}
                                    className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <Label htmlFor="owner">Propriétaire *</Label>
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
                                {errors.owner_id && <p className="text-red-500 text-xs mt-1">{errors.owner_id}</p>}
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button type="submit" disabled={processing} className="bg-emerald-600 hover:bg-emerald-700">
                                    {processing ? 'Création...' : 'Créer la plante'}
                                </Button>
                                <Button type="button" variant="outline" asChild>
                                    <Link href={route('admin.plants.index')}>Annuler</Link>
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
