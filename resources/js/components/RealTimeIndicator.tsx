import { useEffect, useState } from 'react';

export default function RealTimeIndicator() {
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        // @ts-ignore
        if (typeof window === 'undefined' || !window.Echo) return;

        // @ts-ignore
        const echo = window.Echo;

        if (echo.connector && echo.connector.pusher) {
            const pusher = echo.connector.pusher;
            
            // Check initial state
            setIsConnected(pusher.connection.state === 'connected');

            // Listen to state changes
            pusher.connection.bind('state_change', (states: any) => {
                setIsConnected(states.current === 'connected');
            });
        }
    }, []);

    return (
        <div className="flex items-center gap-2" title={isConnected ? 'Connecté au serveur temps réel' : 'Déconnecté'}>
            <div className="relative flex h-3 w-3">
                {isConnected && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                )}
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isConnected ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
            </div>
            <span className="text-xs text-gray-500 hidden sm:inline-block">
                {isConnected ? 'En direct' : 'Hors ligne'}
            </span>
        </div>
    );
}
