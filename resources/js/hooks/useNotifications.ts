import { useEffect } from 'react';
import { toast } from 'sonner';
import { PlantNotification } from '@/types';

export function useNotifications(userId: number) {
    useEffect(() => {
        // @ts-ignore
        if (typeof window === 'undefined' || !window.Echo) return;

        // Since we broadcast on a channel, we need to make sure the backend broadcasts it to user.{id}
        // or we could listen to a general notification channel if implemented.
        // For now we assume a private channel private-App.Models.User.{userId} standard in Laravel,
        // but let's just use a simple channel for demo if needed, or the default private-App.Models.User.{id}

        const channel = window.Echo.private(`App.Models.User.${userId}`);

        channel.notification((notification: any) => {
            console.log('New notification received:', notification);
            toast(notification.title, {
                description: notification.message,
                icon: '🔔',
                duration: 5000,
            });
        });

        return () => {
            window.Echo.leaveChannel(`private-App.Models.User.${userId}`);
        };
    }, [userId]);
}
