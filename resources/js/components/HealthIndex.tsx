import { Activity } from 'lucide-react';

interface HealthIndexProps {
    value: number;
    size?: 'small' | 'large';
}

export default function HealthIndex({ value, size = 'small' }: HealthIndexProps) {
    let colorClass = 'bg-emerald-500 text-white';
    let label = 'Excellent';
    
    if (value < 50) {
        colorClass = 'bg-red-500 text-white';
        label = 'Critique';
    } else if (value < 80) {
        colorClass = 'bg-amber-500 text-white';
        label = 'Moyen';
    }

    if (size === 'small') {
        return (
            <div className={`flex items-center px-2 py-1 rounded-full text-xs font-bold shadow-sm ${colorClass}`}>
                <Activity className="w-3 h-3 mr-1" />
                {value}%
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        className="text-gray-200 dark:text-gray-700"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                        r="50"
                        cx="64"
                        cy="64"
                    />
                    <circle
                        className={value < 50 ? 'text-red-500' : value < 80 ? 'text-amber-500' : 'text-emerald-500'}
                        strokeWidth="10"
                        strokeDasharray={50 * 2 * Math.PI}
                        strokeDashoffset={50 * 2 * Math.PI - (value / 100) * 50 * 2 * Math.PI}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="50"
                        cx="64"
                        cy="64"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">{value}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">/ 100</span>
                </div>
            </div>
            <span className={`mt-2 font-medium ${value < 50 ? 'text-red-500' : value < 80 ? 'text-amber-500' : 'text-emerald-500'}`}>
                {label}
            </span>
        </div>
    );
}
