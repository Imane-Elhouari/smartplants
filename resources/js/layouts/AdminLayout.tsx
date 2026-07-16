import { PropsWithChildren, useState, useEffect } from 'react';
import { User } from '@/types';
import { Link, router, usePage } from '@inertiajs/react';
import { 
    LayoutDashboard, Users, Leaf, Activity, Zap, 
    Bell, Settings, LogOut, Menu, X, ShieldAlert, Sliders 
} from 'lucide-react';
import { Toaster } from 'sonner';
import { useNotifications } from '@/hooks/useNotifications';
import RealTimeIndicator from '@/components/RealTimeIndicator';
import NotificationBell from '@/components/NotificationBell';

export default function AdminLayout({ user, header, children }: PropsWithChildren<{ user: User, header?: string }>) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    
    // Listen for real-time notifications for the admin
    useNotifications(user.id);

    const navigation = [
        { name: 'Dashboard', href: route('admin.dashboard'), icon: LayoutDashboard, current: route().current('admin.dashboard') },
        { name: 'Plantes', href: route('admin.plants.index'), icon: Leaf, current: route().current('admin.plants.*') },
        { name: 'Utilisateurs', href: route('admin.users.index'), icon: Users, current: route().current('admin.users.*') },
        { name: 'Notifications', href: route('admin.notifications.index'), icon: Bell, current: route().current('admin.notifications.*') },
        { name: 'Types de Capteurs', href: route('admin.sensor-types.index'), icon: Activity, current: route().current('admin.sensor-types.*') },
        { name: 'Types d\'Actionneurs', href: route('admin.actuator-types.index'), icon: Zap, current: route().current('admin.actuator-types.*') },
        { name: 'Seuils d\'alertes', href: route('admin.settings.thresholds'), icon: Sliders, current: route().current('admin.settings.*') },
    ];

    const logout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="h-screen overflow-hidden bg-gray-50 dark:bg-gray-900 flex">
            {/* Mobile Sidebar overlay */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                        SmartGuardian
                    </span>
                    <span className="ml-2 px-2 py-1 text-xs font-semibold bg-emerald-100 text-emerald-800 rounded-full dark:bg-emerald-900/30 dark:text-emerald-400">
                        Admin
                    </span>
                </div>
                
                <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                    {navigation.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                                item.current 
                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' 
                                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700/50'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 mr-3 ${item.current ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-400 dark:text-gray-500'}`} />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center mb-4 px-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold">
                            {user.name.charAt(0)}
                        </div>
                        <div className="ml-3 truncate">
                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                        </div>
                    </div>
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
                <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
                    <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center">
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="p-2 mr-4 text-gray-400 hover:text-gray-500 lg:hidden focus:outline-none"
                            >
                                <Menu className="w-6 h-6" />
                            </button>
                            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                                {header || 'Administration'}
                            </h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <RealTimeIndicator />
                            <NotificationBell 
                                href={route('admin.notifications.index')} 
                                unreadCount={(usePage().props as any).auth?.user?.unreadNotificationsCount || 0} 
                            />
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
