<?php

namespace App\Http\Controllers;

use App\Services\PokemonService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EvolutionController extends Controller
{
    protected $pokemonService;

    public function __construct(PokemonService $pokemonService)
    {
        $this->pokemonService = $pokemonService;
    }

    /**
     * Display evolution explorer
     */
    public function index(Request $request)
    {
        $pokemonList = $this->pokemonService->getPokemonList(20, 0);

        return Inertia::render('Evolution/Index', [
            'pokemon' => $pokemonList,
        ]);
    }

    /**
     * Display evolution chain for specific Pokemon
     */
    public function show(Request $request, $id)
    {
        $details = $this->pokemonService->getPokemonDetails($id);
        $evolution = $this->pokemonService->getPokemonEvolution($id);

        return Inertia::render('Evolution/Show', [
            'pokemon' => $details,
            'evolution' => $evolution,
        ]);
    }
}
