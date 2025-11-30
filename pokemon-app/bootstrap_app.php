<?php

/**
 * Laravel Application Bootstrap
 * Minimal bootstrap for development mode
 */

$basePath = __DIR__;

// Register autoloader
require_once $basePath . '/bootstrap.php';

// Set up environment
if (file_exists($basePath . '/.env')) {
    $dotenv = file_get_contents($basePath . '/.env');
    foreach (explode("\n", $dotenv) as $line) {
        $line = trim($line);
        if (empty($line) || strpos($line, '#') === 0) continue;
        if (strpos($line, '=') === false) continue;
        list($key, $value) = explode('=', $line, 2);
        $key = trim($key);
        $value = trim($value);
        if ($key && $value !== null) {
            putenv($key . '=' . $value);
        }
    }
}

// Simple configuration loader
class Config {
    private static $config = [];
    
    public static function get($key, $default = null) {
        if (empty(self::$config)) {
            self::$config = [
                'app.name' => getenv('APP_NAME') ?: 'PokemonApp',
                'app.env' => getenv('APP_ENV') ?: 'local',
                'app.debug' => getenv('APP_DEBUG') === 'true',
                'app.url' => getenv('APP_URL') ?: 'http://localhost',
                'database.default' => 'sqlite',
                'pokemon.api_base_url' => getenv('POKEMON_API_BASE_URL') ?: 'https://pokeapi.co/api/v2',
            ];
        }
        return self::$config[$key] ?? $default;
    }
}

return [
    'basePath' => $basePath,
];
