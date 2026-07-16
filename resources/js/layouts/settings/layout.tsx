import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import AdminLayout from '@/layouts/AdminLayout';
import MemberLayout from '@/layouts/MemberLayout';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profil',
        url: '/settings/profile',
    },
    {
        title: 'Mot de passe',
        url: '/settings/password',
    },
    {
        title: 'Apparence',
        url: '/settings/appearance',
    },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage<SharedData>().props;
    const currentPath = window.location.pathname;
    
    const user = auth.user;
    const isAdmin = user.roles?.some((r: any) => r.name === 'admin');
    const Layout = isAdmin ? AdminLayout : MemberLayout;

    return (
        <Layout user={user} header="Paramètres">
            <div className="max-w-4xl mx-auto py-2">
                <div className="flex flex-col space-y-6 lg:flex-row lg:space-y-0 lg:space-x-8">
                    <aside className="w-full lg:w-56 flex-shrink-0">
                        <nav className="flex lg:flex-col space-y-0 lg:space-y-1 space-x-2 lg:space-x-0 overflow-x-auto pb-3 lg:pb-0">
                            {sidebarNavItems.map((item) => {
                                const active = currentPath === item.url;
                                return (
                                    <Button
                                        key={item.url}
                                        size="sm"
                                        variant="ghost"
                                        asChild
                                        className={cn('w-full justify-start px-4 py-2.5 rounded-xl transition-all', {
                                            'bg-emerald-50 text-emerald-700 font-semibold hover:bg-emerald-100 hover:text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400': active,
                                            'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800': !active,
                                        })}
                                    >
                                        <Link href={item.url} prefetch>
                                            {item.title}
                                        </Link>
                                    </Button>
                                );
                            })}
                        </nav>
                    </aside>

                    <div className="flex-1 bg-white dark:bg-stone-850 p-6 sm:p-8 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
                        <section className="space-y-6">{children}</section>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
