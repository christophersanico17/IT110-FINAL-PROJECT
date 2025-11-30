<?php

namespace App\Http\Controllers;

use App\Models\UserTeam;
use App\Services\PokemonService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TeamController extends Controller
{
    protected $pokemonService;

    public function __construct(PokemonService $pokemonService)
    {
        $this->pokemonService = $pokemonService;
    }

    /**
     * Display user's team
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $team = $user->getTeam();

        return Inertia::render('Team/Index', [
            'team' => $team,
            'maxTeamSize' => 6,
        ]);
    }

    /**
     * Create new team member - POST
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'pokemon_id' => 'required|string',
            'pokemon_name' => 'required|string',
            'pokemon_image' => 'nullable|string',
            'nickname' => 'nullable|string|max:50',
            'notes' => 'nullable|string|max:500',
        ]);

        $user = $request->user();

        // Check team size limit
        if ($user->team()->count() >= 6) {
            return back()->withErrors(['team' => 'Team is full. Maximum 6 Pokemon.']);
        }

        // Check if Pokemon already in team
        if ($user->team()->where('pokemon_id', $validated['pokemon_id'])->exists()) {
            return back()->withErrors(['pokemon' => 'This Pokemon is already in your team.']);
        }

        $teamMember = $user->addToTeam(
            $validated['pokemon_id'],
            $validated['pokemon_name'],
            $validated['pokemon_image'] ?? null,
            $validated['nickname'] ?? null,
            $validated['notes'] ?? null
        );

        return back()->with('success', "{$validated['pokemon_name']} added to your team!");
    }

    /**
     * Edit team member form - GET
     */
    public function edit(Request $request, $id)
    {
        $user = $request->user();
        $teamMember = $user->team()->findOrFail($id);

        return Inertia::render('Team/Edit', [
            'teamMember' => $teamMember,
        ]);
    }

    /**
     * Update team member - PUT
     */
    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'nickname' => 'nullable|string|max:50',
            'notes' => 'nullable|string|max:500',
            'position' => 'nullable|integer|min:1|max:6',
        ]);

        $user = $request->user();
        $teamMember = $user->team()->findOrFail($id);

        $teamMember->update([
            'nickname' => $validated['nickname'] ?? $teamMember->nickname,
            'notes' => $validated['notes'] ?? $teamMember->notes,
            'position' => $validated['position'] ?? $teamMember->position,
        ]);

        return back()->with('success', 'Team member updated successfully!');
    }

    /**
     * Delete team member - DELETE
     */
    public function destroy(Request $request, $id)
    {
        $user = $request->user();
        $teamMember = $user->team()->findOrFail($id);
        $pokemonName = $teamMember->pokemon_name;

        $teamMember->delete();

        return back()->with('success', "{$pokemonName} removed from your team!");
    }
}
