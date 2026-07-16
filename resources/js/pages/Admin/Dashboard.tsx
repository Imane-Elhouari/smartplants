import AdminLayout from '@/layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Leaf, Users, Activity, AlertTriangle, 
    TrendingUp, Shield, CheckCircle, XCircle 
} from 'lucide-react';
import { 
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, 
    Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Plant, User } from '@/types';
import { Link } from '@inertiajs/react';
import HealthIndex from '@/components/HealthIndex';

interface Stats {
    totalPlants: number;
    totalUsers: number;
    totalReadings: number;
    criticalAlerts: number;
    warningAlerts: number;
    healthyPlants: number;
    warningPlants: number;
    criticalPlants: number;
}

interface DashboardProps {
    auth: { user: User };
    stats: Stats;
    recentPlants: Plant[];
    readingsPerDay: { date: string; count: number }[];
}

const HEALTH_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

export default function Dashboard({ auth, stats, recentPlants, readingsPerDay }: DashboardProps) {
    const statCards = [
        { title: 'Plantes surveillées', value: stats.totalPlants, icon: Leaf, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
        { title: 'Utilisateurs', value: stats.totalUsers, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
        { title: 'Lectures aujourd\'hui', value: stats.totalReadings, icon: Activity, color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-200' },
        { title: 'Alertes critiques', value: stats.criticalAlerts, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
        { title: 'Avertissements', value: stats.warningAlerts, icon: Shield, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
        { title: 'Plantes en bonne santé', value: stats.healthyPlants, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
        { title: 'Plantes en surveillance', value: stats.warningPlants, icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
        { title: 'Plantes critiques', value: stats.criticalPlants, icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
    ];

    const healthPieData = [
        { name: 'Saines', value: stats.healthyPlants },
        { name: 'Surveillance', value: stats.warningPlants },
        { name: 'Critiques', value: stats.criticalPlants },
    ].filter(d => d.value > 0);

    return (
        <AdminLayout user={auth.user} header="Tableau de bord">
            <Head title="Dashboard Admin" />

            {/* Stat Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {statCards.map((card) => (
                    <Card key={card.title} className={`border ${card.border} hover:shadow-md transition-shadow`}>
                        <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        {card.title}
                                    </p>
                                    <p className={`text-3xl font-bold mt-1 ${card.color}`}>
                                        {card.value}
                                    </p>
                                </div>
                                <div className={`p-3 rounded-xl ${card.bg}`}>
                                    <card.icon className={`w-6 h-6 ${card.color}`} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Readings per day bar chart */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base font-semibold text-gray-700">
                                Lectures des capteurs — 7 derniers jours
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={220}>
                                <BarChart data={readingsPerDay}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                                    <YAxis tick={{ fontSize: 12 }} />
                                    <Tooltip />
                                    <Bar dataKey="count" fill="#10b981" radius={[4, 4, 0, 0]} name="Lectures" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Health distribution pie chart */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base font-semibold text-gray-700">
                            Distribution de santé
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {healthPieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={220}>
                                <PieChart>
                                    <Pie
                                        data={healthPieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={50}
                                        outerRadius={80}
                                        paddingAngle={4}
                                        dataKey="value"
                                    >
                                        {healthPieData.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={HEALTH_COLORS[index % HEALTH_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Legend />
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-48 flex items-center justify-center text-gray-400">
                                Aucune plante enregistrée
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Recent Plants */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-base font-semibold text-gray-700">
                        Plantes récentes
                    </CardTitle>
                    <Link href={route('admin.plants.index')} className="text-sm text-emerald-600 hover:underline font-medium">
                        Voir toutes →
                    </Link>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {recentPlants.map(plant => (
                            <Link
                                key={plant.id}
                                href={route('admin.plants.show', plant.id)}
                                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-emerald-50 transition-colors group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                                        <Leaf className="w-5 h-5 text-emerald-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 group-hover:text-emerald-700">{plant.name}</p>
                                        <p className="text-xs text-gray-500">{plant.species} — {(plant as any).location}</p>
                                    </div>
                                </div>
                                <HealthIndex value={plant.health_index} size="small" />
                            </Link>
                        ))}
                        {recentPlants.length === 0 && (
                            <p className="text-center text-gray-400 py-8">Aucune plante enregistrée.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
