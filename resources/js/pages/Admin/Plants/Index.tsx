import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';
import { Plant, User } from '@/types';
import PlantCard from '@/components/PlantCard';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import GlobalSearch from '@/components/GlobalSearch';

interface PaginatedPlants {
    data: Plant[];
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
    links: { url: string | null; label: string; active: boolean }[];
}

interface PlantsIndexProps {
    auth: { user: User };
    plants: PaginatedPlants;
    filters?: { search?: string };
}

export default function PlantsIndex({ auth, plants, filters }: PlantsIndexProps) {
    return (
        <AdminLayout user={auth.user} header="Gestion des Plantes">
            <Head title="Plantes" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Toutes les plantes</h2>
                    <p className="text-sm text-gray-500 mt-1">{plants.total} plante(s) enregistrée(s)</p>
                </div>
                <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
                    <Link href={route('admin.plants.create')}>
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter une plante
                    </Link>
                </Button>
            </div>

            {/* Search bar */}
            <div className="mb-6">
                <GlobalSearch
                    routeName="admin.plants.index"
                    initialQuery={filters?.search}
                    placeholder="Rechercher par nom, espèce, emplacement..."
                />
            </div>

            {/* Plant Cards Grid */}
            {plants.data.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {plants.data.map(plant => (
                        <PlantCard key={plant.id} plant={plant} isAdmin={true} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 text-gray-400">
                    <p className="text-lg">Aucune plante trouvée.</p>
                    <Button asChild className="mt-4 bg-emerald-600 hover:bg-emerald-700">
                        <Link href={route('admin.plants.create')}>
                            <Plus className="w-4 h-4 mr-2" />
                            Créer la première plante
                        </Link>
                    </Button>
                </div>
            )}

            {/* Pagination */}
            {plants.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                    {plants.links.map((link, i) => (
                        link.url ? (
                            <Link key={i} href={link.url}>
                                <Button
                                    variant={link.active ? 'default' : 'outline'}
                                    size="sm"
                                    className={link.active ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            </Link>
                        ) : (
                            <Button key={i} variant="outline" size="sm" disabled dangerouslySetInnerHTML={{ __html: link.label }} />
                        )
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
