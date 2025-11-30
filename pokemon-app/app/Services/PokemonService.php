<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Exception;

class PokemonService
{
    protected $baseUrl = 'https://pokeapi.co/api/v2';
    protected $cacheTimeout = 3600; // 1 hour

    /**
     * Get list of Pokemon with pagination
     */
    public function getPokemonList($limit = 20, $offset = 0)
    {
        try {
            $cacheKey = "pokemon_list_{$limit}_{$offset}";
            
            return Cache::remember($cacheKey, $this->cacheTimeout, function () use ($limit, $offset) {
                $response = Http::timeout(10)->get("{$this->baseUrl}/pokemon", [
                    'limit' => $limit,
                    'offset' => $offset,
                ]);

                if (!$response->successful()) {
                    throw new Exception('Failed to fetch Pokemon list');
                }

                return $this->formatListResponse($response->json());
            });
        } catch (Exception $e) {
            return $this->handleError($e, 'Failed to get Pokemon list');
        }
    }

    /**
     * Get detailed Pokemon information
     */
    public function getPokemonDetails($pokemonId)
    {
        try {
            $cacheKey = "pokemon_details_{$pokemonId}";
            
            return Cache::remember($cacheKey, $this->cacheTimeout, function () use ($pokemonId) {
                $response = Http::timeout(10)->get("{$this->baseUrl}/pokemon/{$pokemonId}");

                if (!$response->successful()) {
                    throw new Exception("Pokemon not found: {$pokemonId}");
                }

                return $this->formatPokemonData($response->json());
            });
        } catch (Exception $e) {
            return $this->handleError($e, "Failed to get Pokemon details for {$pokemonId}");
        }
    }

    /**
     * Get Pokemon evolution chain
     */
    public function getPokemonEvolution($pokemonId)
    {
        try {
            $cacheKey = "pokemon_evolution_{$pokemonId}";
            
            return Cache::remember($cacheKey, $this->cacheTimeout, function () use ($pokemonId) {
                // Get species info first
                $speciesResponse = Http::timeout(10)->get("{$this->baseUrl}/pokemon-species/{$pokemonId}");
                
                if (!$speciesResponse->successful()) {
                    throw new Exception("Species not found: {$pokemonId}");
                }

                $evolutionUrl = $speciesResponse->json('evolution_chain.url');
                
                if (!$evolutionUrl) {
                    return ['error' => false, 'chain' => null];
                }

                $chainResponse = Http::timeout(10)->get($evolutionUrl);
                
                if (!$chainResponse->successful()) {
                    throw new Exception("Failed to fetch evolution chain");
                }

                return [
                    'error' => false,
                    'chain' => $this->formatEvolutionChain($chainResponse->json('chain')),
                ];
            });
        } catch (Exception $e) {
            return $this->handleError($e, "Failed to get evolution chain for {$pokemonId}");
        }
    }

    /**
     * Get Pokemon by region
     */
    public function getPokemonByRegion($regionId)
    {
        try {
            $cacheKey = "pokemon_region_{$regionId}";
            
            return Cache::remember($cacheKey, $this->cacheTimeout, function () use ($regionId) {
                $response = Http::timeout(10)->get("{$this->baseUrl}/region/{$regionId}");

                if (!$response->successful()) {
                    throw new Exception("Region not found: {$regionId}");
                }

                return $this->formatRegionData($response->json());
            });
        } catch (Exception $e) {
            return $this->handleError($e, "Failed to get region data for {$regionId}");
        }
    }

    /**
     * Get all regions
     */
    public function getAllRegions()
    {
        try {
            $cacheKey = "all_regions";
            
            return Cache::remember($cacheKey, $this->cacheTimeout, function () {
                $response = Http::timeout(10)->get("{$this->baseUrl}/region");

                if (!$response->successful()) {
                    throw new Exception('Failed to fetch regions');
                }

                return $response->json('results');
            });
        } catch (Exception $e) {
            return $this->handleError($e, 'Failed to get all regions');
        }
    }

    /**
     * Format Pokemon list response
     */
    protected function formatListResponse($data)
    {
        return [
            'error' => false,
            'count' => $data['count'],
            'results' => collect($data['results'] ?? [])->map(function ($pokemon) {
                return [
                    'id' => $this->extractIdFromUrl($pokemon['url']),
                    'name' => $pokemon['name'],
                    'url' => $pokemon['url'],
                ];
            })->toArray(),
        ];
    }

    /**
     * Format Pokemon data with additional info
     */
    protected function formatPokemonData($data)
    {
        return [
            'error' => false,
            'id' => $data['id'],
            'name' => $data['name'],
            'image' => $data['sprites']['other']['official-artwork']['front_default'] ?? $data['sprites']['front_default'],
            'height' => $data['height'],
            'weight' => $data['weight'],
            'types' => collect($data['types'] ?? [])->map(fn($t) => $t['type']['name'])->toArray(),
            'abilities' => collect($data['abilities'] ?? [])->map(fn($a) => $a['ability']['name'])->toArray(),
            'stats' => collect($data['stats'] ?? [])->map(function ($stat) {
                return [
                    'name' => $stat['stat']['name'],
                    'value' => $stat['base_stat'],
                ];
            })->toArray(),
        ];
    }

    /**
     * Format evolution chain data
     */
    protected function formatEvolutionChain($chainData)
    {
        $chain = [];
        $current = $chainData;

        while ($current) {
            $chain[] = [
                'name' => $current['species']['name'],
                'id' => $this->extractIdFromUrl($current['species']['url']),
            ];

            $current = $current['evolves_to'][0] ?? null;
        }

        return $chain;
    }

    /**
     * Format region data
     */
    protected function formatRegionData($data)
    {
        return [
            'error' => false,
            'name' => $data['name'],
            'main_generation' => $data['main_generation']['name'] ?? null,
            'pokedexes' => collect($data['pokedexes'] ?? [])->map(fn($p) => $p['name'])->toArray(),
        ];
    }

    /**
     * Extract ID from API URL
     */
    protected function extractIdFromUrl($url)
    {
        $parts = explode('/', rtrim($url, '/'));
        return end($parts);
    }

    /**
     * Handle API errors with soft fail
     */
    protected function handleError(Exception $e, $message)
    {
        \Log::error($message, ['exception' => $e->getMessage()]);
        
        return [
            'error' => true,
            'message' => $message,
            'fallback' => true, // Indicate to frontend to use fallback UI
        ];
    }

    /**
     * Clear cache for specific Pokemon
     */
    public function invalidateCache($pokemonId = null)
    {
        if ($pokemonId) {
            Cache::forget("pokemon_details_{$pokemonId}");
            Cache::forget("pokemon_evolution_{$pokemonId}");
        } else {
            // Clear all Pokemon-related caches
            Cache::flush();
        }
    }
}
