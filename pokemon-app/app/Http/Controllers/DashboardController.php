<?php

namespace App\Http\Controllers;

use App\Services\PokemonService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    protected $pokemonService;

    public function __construct(PokemonService $pokemonService)
    {
        $this->pokemonService = $pokemonService;
    }

    public function index(Request $request)
    {
        $user = $request->user();
        $team = $user->getTeam();

        return Inertia::render('Dashboard', [
            'team' => $team,
            'teamCount' => count($team),
        ]);
    }
}
