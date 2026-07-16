import { useEffect, useState } from 'react';
import { SensorReading } from '@/types';

export function useRealTimeSensor(plantId: number, initialReadings: Record<number, SensorReading[]> = {}) {
    const [readings, setReadings] = useState<Record<number, SensorReading[]>>(initialReadings);

    useEffect(() => {
        // @ts-ignore - Echo is globally available via window.Echo in app.tsx
        if (typeof window === 'undefined' || !window.Echo) return;

        const channel = window.Echo.channel(`plant.${plantId}`);

        channel.listen('.sensor.reading.recorded', (e: any) => {
            console.log('New reading received:', e);
            const { sensor_id, value, recorded_at } = e;
            
            setReadings(prev => {
                const sensorReadings = prev[sensor_id] || [];
                // Only add if it's not a duplicate
                if (sensorReadings.some(r => r.recorded_at === recorded_at)) {
                    return prev;
                }
                
                return {
                    ...prev,
                    [sensor_id]: [...sensorReadings, { 
                        id: Date.now(), // dummy ID for real-time
                        sensor_id, 
                        value, 
                        recorded_at 
                    }]
                };
            });
        });

        return () => {
            channel.stopListening('.sensor.reading.recorded');
            window.Echo.leaveChannel(`plant.${plantId}`);
        };
    }, [plantId]);

    return readings;
}
