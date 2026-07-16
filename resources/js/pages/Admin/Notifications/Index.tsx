import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { PlantNotification, User } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Info, CheckCircle, Leaf } from 'lucide-react';

interface PaginatedNotifications {
    data: (PlantNotification & { plant?: { name: string }; sensor?: { name: string } })[];
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
    last_page: number;
}

interface NotificationsIndexProps {
    auth: { user: User };
    notifications: PaginatedNotifications;
}

const TypeIcon = ({ type }: { type: string }) => {
    if (type === 'critical') return <AlertTriangle className="w-4 h-4 text-red-500" />;
    if (type === 'warning') return <AlertTriangle className="w-4 h-4 text-amber-500" />;
    return <Info className="w-4 h-4 text-blue-500" />;
};

const TypeBadge = ({ type }: { type: string }) => {
    const variants: Record<string, string> = {
        critical: 'bg-red-100 text-red-700 border-red-200',
        warning: 'bg-amber-100 text-amber-700 border-amber-200',
        info: 'bg-blue-100 text-blue-700 border-blue-200',
    };
    return (
        <Badge variant="outline" className={`${variants[type] || ''} text-xs capitalize`}>
            {type}
        </Badge>
    );
};

export default function NotificationsIndex({ auth, notifications }: NotificationsIndexProps) {
    const handleMarkRead = (id: number) => {
        router.post(route('admin.notifications.read', id), {}, { preserveScroll: true });
    };

    const handleMarkAllRead = () => {
        notifications.data
            .filter(n => !n.is_read)
            .forEach(n => router.post(route('admin.notifications.read', n.id), {}, { preserveScroll: true }));
    };

    const unreadCount = notifications.data.filter(n => !n.is_read).length;

    return (
        <AdminLayout user={auth.user} header="Alertes & Notifications">
            <Head title="Notifications" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Alertes des plantes</h2>
                    <p className="text-sm text-gray-500 mt-1">{notifications.total} alerte(s) — {unreadCount} non lue(s)</p>
                </div>
                {unreadCount > 0 && (
                    <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Tout marquer comme lu
                    </Button>
                )}
            </div>

            <div className="space-y-3">
                {notifications.data.map(notif => (
                    <div
                        key={notif.id}
                        className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                            !notif.is_read ? 'bg-white shadow-sm border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'
                        }`}
                    >
                        <div className="mt-0.5">
                            <TypeIcon type={notif.type} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 flex-wrap">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="font-semibold text-sm text-gray-900">{notif.title}</p>
                                    <TypeBadge type={notif.type} />
                                    {!notif.is_read && (
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                                    )}
                                </div>
                                <span className="text-xs text-gray-400 whitespace-nowrap">
                                    {new Date(notif.created_at).toLocaleString('fr-FR')}
                                </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                            <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                                {notif.plant && (
                                    <Link
                                        href={route('admin.plants.show', notif.plant_id)}
                                        className="flex items-center gap-1 text-emerald-600 hover:underline font-medium"
                                    >
                                        <Leaf className="w-3 h-3" />
                                        {notif.plant.name}
                                    </Link>
                                )}
                                {notif.sensor && (
                                    <span>— {notif.sensor.name}</span>
                                )}
                            </div>
                        </div>
                        {!notif.is_read && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-emerald-600 hover:bg-emerald-50 flex-shrink-0"
                                onClick={() => handleMarkRead(notif.id)}
                            >
                                Lu
                            </Button>
                        )}
                    </div>
                ))}
                {notifications.data.length === 0 && (
                    <div className="text-center py-16 text-gray-400">
                        <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>Aucune alerte — tout va bien !</p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {notifications.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {notifications.links.map((link, i) => (
                        link.url ? (
                            <Link key={i} href={link.url}>
                                <Button variant={link.active ? 'default' : 'outline'} size="sm"
                                    className={link.active ? 'bg-emerald-600 hover:bg-emerald-700' : ''}
                                    dangerouslySetInnerHTML={{ __html: link.label }} />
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
