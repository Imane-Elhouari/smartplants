<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Plant;

class EnsureUserOwnsPlant
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $plant = $request->route('plant');
        
        if ($plant) {
            $plantModel = $plant instanceof Plant ? $plant : Plant::find($plant);
            if ($plantModel && $plantModel->owner_id !== $request->user()->id && !$request->user()->hasRole('admin')) {
                abort(403, 'Unauthorized access to this plant.');
            }
        }

        return $next($request);
    }
}
