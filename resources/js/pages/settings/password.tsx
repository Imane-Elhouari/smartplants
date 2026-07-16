import InputError from '@/components/input-error';
import SettingsLayout from '@/layouts/settings/layout';
import { Transition } from '@headlessui/react';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useRef } from 'react';

import HeadingSmall from '@/components/heading-small';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';

export default function Password() {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <SettingsLayout>
            <Head title="Sécurité — Mot de passe" />

            <div className="space-y-6">
                <HeadingSmall title="Changer le mot de passe" description="Assurez-vous que votre compte utilise un mot de passe long et complexe pour rester sécurisé." />

                <form onSubmit={updatePassword} className="space-y-5 max-w-xl">
                    <div className="space-y-1.5">
                        <Label htmlFor="current_password">Mot de passe actuel</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                            <Input
                                id="current_password"
                                ref={currentPasswordInput}
                                value={data.current_password}
                                onChange={(e) => setData('current_password', e.target.value)}
                                type="password"
                                className="pl-10 rounded-xl"
                                autoComplete="current-password"
                                placeholder="Mot de passe actuel"
                            />
                        </div>
                        <InputError message={errors.current_password} />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="password">Nouveau mot de passe</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                            <Input
                                id="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                type="password"
                                className="pl-10 rounded-xl"
                                autoComplete="new-password"
                                placeholder="Nouveau mot de passe"
                            />
                        </div>
                        <InputError message={errors.password} />
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="password_confirmation">Confirmer le nouveau mot de passe</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                            <Input
                                id="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                type="password"
                                className="pl-10 rounded-xl"
                                autoComplete="new-password"
                                placeholder="Répéter le mot de passe"
                            />
                        </div>
                        <InputError message={errors.password_confirmation} />
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <Button disabled={processing} className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 rounded-xl">
                            Enregistrer le mot de passe
                        </Button>

                        <Transition
                            show={recentlySuccessful}
                            enter="transition ease-in-out duration-300"
                            enterFrom="opacity-0"
                            leave="transition ease-in-out duration-300"
                            leaveTo="opacity-0"
                        >
                            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Mot de passe enregistré !</p>
                        </Transition>
                    </div>
                </form>
            </div>
        </SettingsLayout>
    );
}
