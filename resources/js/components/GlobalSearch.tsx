import { useEffect, useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { Search, X } from 'lucide-react';

interface GlobalSearchProps {
    routeName?: string;
    placeholder?: string;
    initialQuery?: string;
    className?: string;
}

/**
 * Global debounced search input.
 * Navigates to the current route with ?search=... after a 350ms debounce.
 */
export default function GlobalSearch({
    routeName,
    placeholder = 'Rechercher...',
    initialQuery = '',
    className = '',
}: GlobalSearchProps) {
    const [query, setQuery] = useState(initialQuery);
    const debounceRef = useRef<any>(null);

    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);

        debounceRef.current = setTimeout(() => {
            const params: Record<string, string> = {};
            if (query.trim()) params.search = query.trim();

            if (routeName) {
                router.get(route(routeName), params, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                });
            } else {
                // Use current URL
                router.get(window.location.pathname, params, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                });
            }
        }, 350);

        return () => {
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, [query]);

    const clear = () => setQuery('');

    return (
        <div className={`relative ${className}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-9 pr-9 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent bg-white transition-all"
            />
            {query && (
                <button
                    type="button"
                    onClick={clear}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X className="w-3.5 h-3.5" />
                </button>
            )}
        </div>
    );
}
