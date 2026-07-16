import { Bell } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';

interface NotificationBellProps {
    unreadCount: number;
    href: string;
}

export default function NotificationBell({ unreadCount: initialCount, href }: NotificationBellProps) {
    const [unreadCount, setUnreadCount] = useState(initialCount);

    // If we wanted to listen for new notifications and increment the count in real-time,
    // we could use another Echo listener here. For simplicity, we just use the initialCount 
    // and let Inertia re-fetches handle the rest, or just keep it synced if needed.
    useEffect(() => {
        setUnreadCount(initialCount);
    }, [initialCount]);

    return (
        <Link href={href} className="relative p-2 text-stone-400 hover:text-stone-500 transition-colors hover:bg-stone-100 dark:hover:bg-stone-700 rounded-full inline-flex">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white border-2 border-white dark:border-stone-800">
                    {unreadCount > 9 ? '9+' : unreadCount}
                </span>
            )}
        </Link>
    );
}
