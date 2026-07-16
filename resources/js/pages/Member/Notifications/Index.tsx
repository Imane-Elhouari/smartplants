import MemberLayout from '@/layouts/MemberLayout';
import { Head, Link, router } from '@inertiajs/react';
import { User, PlantNotification, Plant } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bell, AlertTriangle, Info, CheckCircle, Leaf, ArrowRight } from 'lucide-react';

interface NotificationWithPlant extends PlantNotification {
    plant?: Plant;
}

interface NotificationsIndexProps {
    auth: { user: User };
    notifications: {
        data: NotificationWithPlant[];
        current_page: number;
        last_page: number;
        next_page_url: string | null;
        prev_page_url: string | null;
    };
}

const typeConfig = {
    critical: { icon: AlertTriangle, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-100 text-red-700', iconColor: 'text-red-500' },
    warning:  { icon: AlertTriangle, bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-700', iconColor: 'text-amber-500' },
    info:     { icon: Info, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-100 text-blue-700', iconColor: 'text-blue-500' },
};

export default function NotificationsIndex({ auth, notifications }: NotificationsIndexProps) {
    const markAsRead = (id: number) => {
        router.post(route('member.notifications.read', id), {}, { preserveScroll: true });
    };

    const unreadCount = notifications.data.filter(n => !n.is_read).length;

    return (
        <MemberLayout user={auth.user} header="Notifications">
            <Head title="Notifications" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Bell className="w-6 h-6 text-emerald-500" />
                        Mes Notifications
                    </h2>
                    {unreadCount > 0 && (
                        <p className="text-sm text-amber-600 mt-1 font-medium">{unreadCount} non lue(s)</p>
                    )}
                </div>
            </div>

            {notifications.data.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    <Bell className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium">Aucune notification</p>
                    <p className="text-sm mt-2">Tout va bien, vos plantes sont en bonne santé 🌿</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {notifications.data.map(notif => {
                        const cfg = typeConfig[notif.type] ?? typeConfig.info;
                        const Icon = cfg.icon;

                        return (
                            <Card key={notif.id} className={`border ${cfg.border} ${!notif.is_read ? cfg.bg : 'bg-white opacity-70'} transition-opacity`}>
                                <CardContent className="pt-4 pb-4">
                                    <div className="flex items-start gap-3">
                                        <div className={`p-2 rounded-lg ${notif.is_read ? 'bg-gray-100' : cfg.bg}`}>
                                            <Icon className={`w-4 h-4 ${notif.is_read ? 'text-gray-400' : cfg.iconColor}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                                                <p className="font-semibold text-sm text-gray-900">{notif.title}</p>
                                                <div className="flex items-center gap-2">
                                                    <Badge className={`text-xs ${cfg.badge}`}>
                                                        {notif.type === 'critical' ? 'Critique' : notif.type === 'warning' ? 'Avertissement' : 'Info'}
                                                    </Badge>
                                                    <span className="text-xs text-gray-400 whitespace-nowrap">
                                                        {new Date(notif.created_at).toLocaleString('fr-FR')}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                                            <div className="flex items-center gap-3 flex-wrap">
                                                {notif.plant && (
                                                    <Link
                                                        href={route('member.plants.show', notif.plant.id)}
                                                        className="text-xs text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1"
                                                    >
                                                        <Leaf className="w-3 h-3" />
                                                        {notif.plant.name}
                                                        <ArrowRight className="w-3 h-3" />
                                                    </Link>
                                                )}
                                                {!notif.is_read && (
                                                    <button
                                                        onClick={() => markAsRead(notif.id)}
                                                        className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1"
                                                    >
                                                        <CheckCircle className="w-3 h-3" />
                                                        Marquer comme lue
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Pagination */}
            {notifications.last_page > 1 && (
                <div className="flex justify-center gap-3 mt-8">
                    {notifications.prev_page_url && (
                        <Link href={notifications.prev_page_url}>
                            <Button variant="outline" size="sm">← Précédent</Button>
                        </Link>
                    )}
                    <span className="text-sm text-gray-500 self-center">
                        Page {notifications.current_page} / {notifications.last_page}
                    </span>
                    {notifications.next_page_url && (
                        <Link href={notifications.next_page_url}>
                            <Button variant="outline" size="sm">Suivant →</Button>
                        </Link>
                    )}
                </div>
            )}
        </MemberLayout>
    );
}
