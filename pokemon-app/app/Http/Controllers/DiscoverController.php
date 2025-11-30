<?php

namespace App\Http\Controllers;

use App\Services\PokemonService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DiscoverController extends Controller
{
    protected $pokemonService;

    public function __construct(PokemonService $pokemonService)
    {
        $this->pokemonService = $pokemonService;
    }

    /**
     * Display list of Pokemon
     */
    public function index(Request $request)
    {
        $limit = $request->get('limit', 20);
        $offset = $request->get('offset', 0);
        $search = $request->get('search', '');

        $pokemonList = $this->pokemonService->getPokemonList($limit, $offset);

        // Filter by search query if provided
        if ($search && !isset($pokemonList['error'])) {
            $pokemonList['results'] = array_filter(
                $pokemonList['results'],
                fn($p) => stripos($p['name'], $search) !== false
            );
        }

        return Inertia::render('Discover/Index', [
            'pokemon' => $pokemonList,
            'search' => $search,
            'limit' => $limit,
            'offset' => $offset,
        ]);
    }

    /**
     * Display Pokemon details
     */
    public function show(Request $request, $id)
    {
        $details = $this->pokemonService->getPokemonDetails($id);

        return Inertia::render('Discover/Show', [
            'pokemon' => $details,
        ]);
    }
}
