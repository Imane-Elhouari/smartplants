import { PropsWithChildren } from 'react';
import { Leaf } from 'lucide-react';

export default function AuthLayout({ children, title }: PropsWithChildren<{ title?: string }>) {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 dark:bg-gray-900 px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col items-center">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-4">
                    <Leaf className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white text-center">
                    {title || "Smart Plant Health Guardian"}
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Connectez-vous pour surveiller vos plantes
                </p>
            </div>
            
            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="px-6 py-8 sm:p-10">
                    {children}
                </div>
            </div>
        </div>
    );
}
