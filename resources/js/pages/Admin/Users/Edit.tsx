import AdminLayout from '@/layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, UserCog } from 'lucide-react';

interface EditUserProps {
    auth: { user: User };
    user: User & { roles: { name: string }[] };
}

export default function EditUser({ auth, user }: EditUserProps) {
    const currentRole = user.roles?.[0]?.name || 'member';

    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        password: '',
        password_confirmation: '',
        role: currentRole,
        is_active: user.is_active ?? true,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('admin.users.update', user.id));
    };

    return (
        <AdminLayout user={auth.user} header="Modifier un utilisateur">
            <Head title={`Modifier — ${user.name}`} />

            <div className="max-w-2xl mx-auto">
                <Link
                    href={route('admin.users.index')}
                    className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 transition-colors mb-6"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Retour aux utilisateurs
                </Link>

                <Card className="shadow-sm">
                    <CardHeader className="border-b border-gray-100 pb-4">
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <UserCog className="w-5 h-5 text-emerald-600" />
                            Modifier le compte — <span className="text-emerald-700">{user.name}</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <form onSubmit={submit} className="space-y-5">
                            {/* Nom & Email */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-1">
                                    <Label htmlFor="name">Nom complet <span className="text-red-500">*</span></Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        className={errors.name ? 'border-red-400' : ''}
                                    />
                                    {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                                </div>
                                <div className="space-y-1">
                                    <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={e => setData('email', e.target.value)}
                                        className={errors.email ? 'border-red-400' : ''}
                                    />
                                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Nouveau mot de passe (optionnel) */}
                            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                <p className="text-xs text-amber-700 font-medium mb-3">🔒 Nouveau mot de passe (laisser vide pour ne pas changer)</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <Label htmlFor="password">Nouveau mot de passe</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={e => setData('password', e.target.value)}
                                            placeholder="Min. 8 caractères"
                                            className={errors.password ? 'border-red-400' : ''}
                                        />
                                        {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <Label htmlFor="password_confirmation">Confirmer</Label>
                                        <Input
                                            id="password_confirmation"
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={e => setData('password_confirmation', e.target.value)}
                                            placeholder="Répéter le nouveau mot de passe"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Role */}
                            <div className="space-y-1">
                                <Label htmlFor="role">Rôle <span className="text-red-500">*</span></Label>
                                <Select value={data.role} onValueChange={v => setData('role', v)}>
                                    <SelectTrigger id="role">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="member">👤 Membre</SelectItem>
                                        <SelectItem value="admin">🛡️ Administrateur</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.role && <p className="text-red-500 text-xs">{errors.role}</p>}
                            </div>

                            {/* Active status */}
                            <div className="flex items-center gap-3 py-1">
                                <Switch
                                    id="is_active"
                                    checked={data.is_active}
                                    onCheckedChange={(v: boolean) => setData('is_active', v)}
                                />
                                <div>
                                    <Label htmlFor="is_active" className="cursor-pointer">Compte actif</Label>
                                    <p className="text-xs text-gray-500">L'utilisateur peut se connecter si le compte est actif.</p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-2 border-t border-gray-100">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                                >
                                    {processing ? 'Mise à jour...' : 'Enregistrer les modifications'}
                                </Button>
                                <Link href={route('admin.users.index')}>
                                    <Button type="button" variant="outline">
                                        Annuler
                                    </Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
