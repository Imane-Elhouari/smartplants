/**
 * Loading Skeletons — reusable pulse skeleton components
 */

export function SkeletonCard() {
    return (
        <div className="bg-white rounded-xl border border-gray-100 p-5 animate-pulse">
            <div className="flex items-center justify-between mb-4">
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="w-10 h-10 bg-gray-200 rounded-xl" />
            </div>
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-2" />
            <div className="h-3 bg-gray-100 rounded w-2/3" />
        </div>
    );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
    return (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden animate-pulse">
            {/* Header */}
            <div className="border-b border-gray-100 p-4 flex gap-4">
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="h-4 bg-gray-200 rounded w-1/5" />
                <div className="h-4 bg-gray-200 rounded w-1/5" />
            </div>
            {/* Rows */}
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="border-b border-gray-50 p-4 flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-gray-200 flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-1/3" />
                        <div className="h-3 bg-gray-100 rounded w-1/4" />
                    </div>
                    <div className="h-6 w-16 bg-gray-100 rounded-full" />
                    <div className="h-8 w-20 bg-gray-100 rounded" />
                </div>
            ))}
        </div>
    );
}

export function SkeletonPlantCard() {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
            <div className="h-36 bg-gray-200" />
            <div className="p-4 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-2/3" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
                <div className="flex gap-2">
                    <div className="h-5 w-16 bg-gray-100 rounded-full" />
                    <div className="h-5 w-20 bg-gray-100 rounded-full" />
                </div>
                <div className="flex justify-between items-center pt-2">
                    <div className="h-4 bg-gray-100 rounded w-1/4" />
                    <div className="h-8 w-16 bg-gray-200 rounded-lg" />
                </div>
            </div>
        </div>
    );
}

export function SkeletonSensorCard() {
    return (
        <div className="bg-white rounded-xl border border-gray-100 p-4 animate-pulse">
            <div className="flex items-center justify-between mb-3">
                <div className="h-3 bg-gray-200 rounded w-2/3" />
                <div className="w-8 h-8 bg-gray-200 rounded-full" />
            </div>
            <div className="h-8 bg-gray-200 rounded w-1/2 mb-2" />
            <div className="h-2 bg-gray-100 rounded w-full" />
        </div>
    );
}

export function SkeletonDashboardStats() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    );
}
