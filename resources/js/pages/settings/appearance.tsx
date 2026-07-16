import { Head } from '@inertiajs/react';
import AppearanceTabs from '@/components/appearance-tabs';
import HeadingSmall from '@/components/heading-small';
import SettingsLayout from '@/layouts/settings/layout';

export default function Appearance() {
    return (
        <SettingsLayout>
            <Head title="Apparence" />

            <div className="space-y-6">
                <HeadingSmall title="Thème & Apparence" description="Personnalisez l'apparence de votre espace de travail." />
                
                <div className="bg-stone-50 dark:bg-stone-900/50 p-6 rounded-2xl border border-stone-100 dark:border-stone-800">
                    <AppearanceTabs />
                </div>
            </div>
        </SettingsLayout>
    );
}
