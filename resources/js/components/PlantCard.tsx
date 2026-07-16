import { Plant } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, MapPin, Activity } from 'lucide-react';
import HealthIndex from './HealthIndex';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface PlantCardProps {
    plant: Plant;
    isAdmin?: boolean;
}

export default function PlantCard({ plant, isAdmin = false }: PlantCardProps) {
    const routePrefix = isAdmin ? 'admin' : 'member';
    
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {plant.photo ? (
                <div className="h-48 w-full relative">
                    <img src={plant.photo} alt={plant.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2">
                        <HealthIndex value={plant.health_index} size="small" />
                    </div>
                </div>
            ) : (
                <div className="h-48 w-full bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/40 flex items-center justify-center relative">
                    <Leaf className="w-16 h-16 text-emerald-400 opacity-50" />
                    <div className="absolute top-2 right-2">
                        <HealthIndex value={plant.health_index} size="small" />
                    </div>
                </div>
            )}
            
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between">
                    <span className="truncate">{plant.name}</span>
                </CardTitle>
                <CardDescription className="flex items-center mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {plant.location}
                </CardDescription>
            </CardHeader>
            
            <CardContent>
                <div className="flex gap-2 flex-wrap mb-2">
                    <Badge variant="outline" className="text-xs">
                        {plant.species}
                    </Badge>
                    <Badge variant="secondary" className="text-xs flex items-center">
                        <Activity className="w-3 h-3 mr-1" />
                        {plant.sensors?.length || 0} Capteurs
                    </Badge>
                </div>
                {plant.description && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mt-2">
                        {plant.description}
                    </p>
                )}
            </CardContent>
            
            <CardFooter>
                <Button asChild className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    <Link href={route(`${routePrefix}.plants.show`, plant.id)}>
                        Détails & Tableau de bord
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
