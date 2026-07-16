import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { User } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Pencil, Trash2, UserCheck, UserX, Users } from 'lucide-react';
import { useState } from 'react';
import GlobalSearch from '@/components/GlobalSearch';

interface AppUser {
    id: number;
    name: string;
    email: string;
    is_active: boolean;
    created_at: string;
    roles: { name: string }[];
}

interface PaginatedUsers {
    data: AppUser[];
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
    last_page: number;
}

interface UsersIndexProps {
    auth: { user: User };
    users: PaginatedUsers;
    filters?: { search?: string };
}

export default function UsersIndex({ auth, users, filters }: UsersIndexProps) {
    const [deleting, setDeleting] = useState<number | null>(null);

    const handleDelete = (userId: number, userName: string) => {
        if (confirm(`Voulez-vous vraiment supprimer "${userName}" ?`)) {
            setDeleting(userId);
            router.delete(route('admin.users.destroy', userId), {
                onFinish: () => setDeleting(null),
            });
        }
    };

    return (
        <AdminLayout user={auth.user} header="Gestion des Utilisateurs">
            <Head title="Utilisateurs" />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Utilisateurs</h2>
                    <p className="text-sm text-gray-500 mt-1">{users.total} utilisateur(s)</p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <GlobalSearch routeName="admin.users.index" initialQuery={filters?.search} placeholder="Rechercher par nom, email..." className="w-full sm:w-64" />
                    <Button asChild className="bg-emerald-600 hover:bg-emerald-700 whitespace-nowrap">
                        <Link href={route('admin.users.create')}>
                            <Plus className="w-4 h-4 mr-2" />
                            Ajouter un utilisateur
                        </Link>
                    </Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Utilisateur</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Rôle</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Statut</th>
                                    <th className="text-left px-6 py-4 font-semibold text-gray-600">Inscription</th>
                                    <th className="text-right px-6 py-4 font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map(u => (
                                    <tr key={u.id} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700">
                                                    {u.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{u.name}</p>
                                                    <p className="text-xs text-gray-500">{u.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {u.roles.map(r => (
                                                <Badge key={r.name} className={r.name === 'admin' ? 'bg-violet-100 text-violet-700 border-violet-200' : 'bg-blue-100 text-blue-700 border-blue-200'} variant="outline">
                                                    {r.name}
                                                </Badge>
                                            ))}
                                        </td>
                                        <td className="px-6 py-4">
                                            {u.is_active ? (
                                                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 flex items-center gap-1 w-fit" variant="outline">
                                                    <UserCheck className="w-3 h-3" />
                                                    Actif
                                                </Badge>
                                            ) : (
                                                <Badge className="bg-gray-100 text-gray-600 flex items-center gap-1 w-fit" variant="outline">
                                                    <UserX className="w-3 h-3" />
                                                    Inactif
                                                </Badge>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">
                                            {new Date(u.created_at).toLocaleDateString('fr-FR')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button asChild variant="ghost" size="sm">
                                                    <Link href={route('admin.users.edit', u.id)}>
                                                        <Pencil className="w-4 h-4" />
                                                    </Link>
                                                </Button>
                                                {u.id !== auth.user.id && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                                        onClick={() => handleDelete(u.id, u.name)}
                                                        disabled={deleting === u.id}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {users.data.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12 text-gray-400">
                                            Aucun utilisateur trouvé.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            {/* Pagination */}
            {users.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {users.links.map((link, i) => (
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
