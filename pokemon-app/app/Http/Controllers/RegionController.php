<?php

namespace App\Http\Controllers;

use App\Services\PokemonService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RegionController extends Controller
{
    protected $pokemonService;

    public function __construct(PokemonService $pokemonService)
    {
        $this->pokemonService = $pokemonService;
    }

    /**
     * Display regions list
     */
    public function index(Request $request)
    {
        $regions = $this->pokemonService->getAllRegions();

        return Inertia::render('Regions/Index', [
            'regions' => $regions,
        ]);
    }

    /**
     * Display region details with Pokemon
     */
    public function show(Request $request, $id)
    {
        $regionData = $this->pokemonService->getPokemonByRegion($id);

        return Inertia::render('Regions/Show', [
            'region' => $regionData,
        ]);
    }
}
