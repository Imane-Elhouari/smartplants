import { type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import DeleteUser from '@/components/delete-user';
import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SettingsLayout from '@/layouts/settings/layout';
import { User, Mail } from 'lucide-react';

export default function Profile({ mustVerifyEmail, status }: { mustVerifyEmail: boolean; status?: string }) {
    const { auth } = usePage<SharedData>().props;

    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: auth.user.name,
        email: auth.user.email,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <SettingsLayout>
            <Head title="Mon Profil" />

            <div className="space-y-6">
                <HeadingSmall title="Informations du Profil" description="Mettez à jour le nom et l'adresse e-mail de votre compte." />

                <form onSubmit={submit} className="space-y-5 max-w-xl">
                    <div className="space-y-1.5">
                        <Label htmlFor="name">Nom complet</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                            <Input
                                id="name"
                                className="pl-10 rounded-xl"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                                autoComplete="name"
                                placeholder="Votre nom complet"
                            />
                        </div>
                        <InputError message={errors.name} />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="email">Adresse e-mail</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                            <Input
                                id="email"
                                type="email"
                                className="pl-10 rounded-xl"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                                autoComplete="username"
                                placeholder="votre.email@exemple.com"
                            />
                        </div>
                        <InputError message={errors.email} />
                    </div>

                    {mustVerifyEmail && auth.user.email_verified_at === null && (
                        <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl text-sm">
                            <p className="text-stone-700 dark:text-stone-300">
                                Votre adresse e-mail n'est pas vérifiée.
                                <Link
                                    href={route('verification.send')}
                                    method="post"
                                    as="button"
                                    className="ml-1 text-emerald-600 dark:text-emerald-400 underline font-medium hover:text-emerald-700"
                                >
                                    Cliquez ici pour renvoyer l'e-mail de vérification.
                                </Link>
                            </p>

                            {status === 'verification-link-sent' && (
                                <div className="mt-2 font-medium text-green-600">
                                    Un nouveau lien de vérification a été envoyé à votre adresse e-mail.
                                </div>
                            )}
                        </div>
                    )}

                    <div className="flex items-center gap-4 pt-2">
                        <Button disabled={processing} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 rounded-xl">
                            Enregistrer
                        </Button>

                        <Transition
                            show={recentlySuccessful}
                            enter="transition ease-in-out duration-300"
                            enterFrom="opacity-0"
                            leave="transition ease-in-out duration-300"
                            leaveTo="opacity-0"
                        >
                            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Modifications enregistrées !</p>
                        </Transition>
                    </div>
                </form>
            </div>

            <div className="pt-6 border-t border-stone-100 dark:border-stone-850">
                <DeleteUser />
            </div>
        </SettingsLayout>
    );
}
