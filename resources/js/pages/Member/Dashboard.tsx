import MemberLayout from '@/layouts/MemberLayout';
import { Head, Link } from '@inertiajs/react';
import { Plant, Sensor, User } from '@/types';
import PlantCard from '@/components/PlantCard';
import { Card, CardContent } from '@/components/ui/card';
import { Bell, Leaf, Activity, TrendingUp } from 'lucide-react';

interface MemberDashboardProps {
    auth: { user: User };
    plants: Plant[];
    unreadNotificationsCount: number;
}

export default function MemberDashboard({ auth, plants, unreadNotificationsCount }: MemberDashboardProps) {
    const avgHealth = plants.length > 0
        ? Math.round(plants.reduce((s, p) => s + p.health_index, 0) / plants.length)
        : 0;

    const totalSensors = plants.reduce((s, p) => s + (p.sensors?.length || 0), 0);

    return (
        <MemberLayout user={auth.user} header="Mon Tableau de bord">
            <Head title="Mon Tableau de bord" />

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Bonjour, {auth.user.name} 👋</h2>
                <p className="text-gray-500 mt-1">Voici l'état de vos plantes en temps réel.</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <Card className="border-emerald-200">
                    <CardContent className="pt-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-medium">Mes plantes</p>
                                <p className="text-3xl font-bold text-emerald-600 mt-1">{plants.length}</p>
                            </div>
                            <div className="p-3 bg-emerald-50 rounded-xl">
                                <Leaf className="w-6 h-6 text-emerald-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-blue-200">
                    <CardContent className="pt-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-medium">Capteurs actifs</p>
                                <p className="text-3xl font-bold text-blue-600 mt-1">{totalSensors}</p>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-xl">
                                <Activity className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className={`${unreadNotificationsCount > 0 ? 'border-amber-300' : 'border-gray-200'}`}>
                    <CardContent className="pt-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-medium">Alertes non lues</p>
                                <p className={`text-3xl font-bold mt-1 ${unreadNotificationsCount > 0 ? 'text-amber-600' : 'text-gray-500'}`}>
                                    {unreadNotificationsCount}
                                </p>
                            </div>
                            <div className={`p-3 rounded-xl ${unreadNotificationsCount > 0 ? 'bg-amber-50' : 'bg-gray-50'}`}>
                                <Bell className={`w-6 h-6 ${unreadNotificationsCount > 0 ? 'text-amber-600' : 'text-gray-400'}`} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Plant Cards */}
            {plants.length > 0 ? (
                <>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Leaf className="w-5 h-5 text-emerald-500" />
                        Mes plantes
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {plants.map(plant => (
                            <PlantCard key={plant.id} plant={plant} isAdmin={false} />
                        ))}
                    </div>
                </>
            ) : (
                <div className="text-center py-20 text-gray-400">
                    <Leaf className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Aucune plante enregistrée</p>
                    <p className="text-sm mt-2">Contactez votre administrateur pour ajouter des plantes à votre compte.</p>
                </div>
            )}
        </MemberLayout>
    );
}
