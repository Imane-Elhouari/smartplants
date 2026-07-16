import { SensorReading } from '@/types';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
} from 'recharts';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { format, parseISO } from 'date-fns';

interface SensorChartProps {
    readings: SensorReading[];
    unit: string;
    color?: string;
    minThreshold?: number;
    maxThreshold?: number;
    sensorName?: string;
}

const TIME_FILTERS = [
    { label: '1h', hours: 1 },
    { label: '6h', hours: 6 },
    { label: '24h', hours: 24 },
    { label: '7j', hours: 168 },
    { label: '30j', hours: 720 },
];

export default function SensorChart({ readings, unit, color = '#10b981', minThreshold, maxThreshold, sensorName }: SensorChartProps) {
    const [activeFilter, setActiveFilter] = useState(24);

    const filteredData = useMemo(() => {
        const cutoff = Date.now() - activeFilter * 3600 * 1000;
        return readings
            .filter(r => new Date(r.recorded_at).getTime() >= cutoff)
            .map(r => ({
                time: r.recorded_at,
                value: Number(r.value),
            }));
    }, [readings, activeFilter]);

    const formatXAxis = (tick: string) => {
        try {
            const date = parseISO(tick);
            if (activeFilter <= 24) return format(date, 'HH:mm');
            return format(date, 'dd/MM HH:mm');
        } catch {
            return tick;
        }
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3">
                    <p className="text-sm text-gray-500 mb-1">
                        {label ? format(parseISO(label), 'dd/MM/yyyy HH:mm') : ''}
                    </p>
                    <p className="text-base font-bold" style={{ color }}>
                        {payload[0].value.toFixed(2)} {unit}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="w-full">
            {/* Time filter buttons */}
            <div className="flex gap-1 mb-4 justify-end">
                {TIME_FILTERS.map(f => (
                    <Button
                        key={f.hours}
                        variant={activeFilter === f.hours ? 'default' : 'outline'}
                        size="sm"
                        className={`text-xs ${activeFilter === f.hours ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-600' : ''}`}
                        onClick={() => setActiveFilter(f.hours)}
                    >
                        {f.label}
                    </Button>
                ))}
            </div>

            {filteredData.length === 0 ? (
                <div className="h-48 flex items-center justify-center text-gray-400 bg-gray-50 rounded-lg">
                    Aucune donnée disponible sur cette période
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={filteredData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                            dataKey="time"
                            tickFormatter={formatXAxis}
                            tick={{ fontSize: 11, fill: '#6b7280' }}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: '#6b7280' }}
                            tickLine={false}
                            axisLine={false}
                            unit={` ${unit}`}
                            width={60}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        {minThreshold !== undefined && (
                            <ReferenceLine y={minThreshold} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: `Min: ${minThreshold}`, position: 'insideTopRight', fontSize: 10, fill: '#f59e0b' }} />
                        )}
                        {maxThreshold !== undefined && (
                            <ReferenceLine y={maxThreshold} stroke="#ef4444" strokeDasharray="4 4" label={{ value: `Max: ${maxThreshold}`, position: 'insideTopRight', fontSize: 10, fill: '#ef4444' }} />
                        )}
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={color}
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 5, stroke: color, strokeWidth: 2, fill: 'white' }}
                            name={sensorName || 'Valeur'}
                        />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
