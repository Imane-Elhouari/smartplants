import { PropsWithChildren, useState } from 'react';
import { User } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard, Leaf, Bell, LogOut, Menu, Droplets, X, UserCircle
} from 'lucide-react';
import { Toaster } from 'sonner';
import { useNotifications } from '@/hooks/useNotifications';

export default function MemberLayout({ user, header, children }: PropsWithChildren<{ user: User, header?: string }>) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Listen for real-time notifications
    useNotifications(user.id);

    const navigation = [
        { name: 'Mon Tableau de bord', href: route('member.dashboard'), icon: LayoutDashboard, current: route().current('member.dashboard') },
        { name: 'Notifications', href: route('member.notifications.index'), icon: Bell, current: route().current('member.notifications.*') },
        { name: 'Mon Profil', href: route('profile.edit'), icon: UserCircle, current: route().current('profile.*') },
    ];

    const logout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="h-screen overflow-hidden bg-stone-50 dark:bg-stone-900 flex">
            {/* Mobile Sidebar overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-stone-800 border-r border-stone-200 dark:border-stone-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between h-16 border-b border-stone-200 dark:border-stone-700 px-4">
                    <div className="flex items-center">
                        <Droplets className="w-6 h-6 text-emerald-500 mr-2" />
                        <span className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
                            SmartPlant
                        </span>
                    </div>
                    <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
                        <X className="w-5 h-5 text-stone-400" />
                    </button>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                                item.current
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                                    : 'text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-700/50'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 mr-3 ${item.current ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-400 dark:text-stone-500'}`} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-stone-200 dark:border-stone-700">
                    <Link
                        href={route('profile.edit')}
                        className="flex items-center mb-4 px-2 rounded-lg hover:bg-stone-50 py-2 transition-colors"
                    >
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3 truncate">
                            <p className="text-sm font-medium text-stone-900 dark:text-white truncate">{user.name}</p>
                            <p className="text-xs text-stone-500 dark:text-stone-400 truncate">{user.email}</p>
                        </div>
                    </Link>
                    <button
                        onClick={logout}
                        className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                    >
                        <LogOut className="w-4 h-4 mr-3" />
                        Déconnexion
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="bg-white dark:bg-stone-800 shadow-sm border-b border-stone-200 dark:border-stone-700 sticky top-0 z-10">
                    <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="p-2 mr-4 text-stone-400 hover:text-stone-500 lg:hidden focus:outline-none"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <h1 className="text-xl font-semibold text-stone-900 dark:text-white">
                                {header || 'Mon Espace'}
                            </h1>
                        </div>
                        <div className="flex items-center gap-3">
                            {/* Bell → navigates to notifications page */}
                            <Link
                                href={route('member.notifications.index')}
                                className="p-2 text-stone-400 hover:text-stone-500 relative transition-colors hover:bg-stone-100 dark:hover:bg-stone-700 rounded-full"
                            >
                                <Bell className="w-5 h-5" />
                                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full border-2 border-white dark:border-stone-800"></span>
                            </Link>
                            {/* Profile avatar */}
                            <Link
                                href={route('profile.edit')}
                                className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm hover:ring-2 hover:ring-emerald-400 transition-all"
                            >
                                {user.name.charAt(0).toUpperCase()}
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
            <Toaster position="top-right" richColors />
        </div>
    );
}
