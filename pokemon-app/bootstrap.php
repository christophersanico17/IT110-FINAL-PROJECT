<?php

// Minimal Laravel bootstrap for development without full Composer installation
// This allows the project to run while Composer dependencies are being installed

namespace App;

use Exception;

class Bootstrap {
    public static function init() {
        // Define base paths
        define('BASE_PATH', __DIR__);
        define('APP_PATH', BASE_PATH . '/app');
        define('RESOURCES_PATH', BASE_PATH . '/resources');
        define('DATABASE_PATH', BASE_PATH . '/database');
        
        // Set error reporting
        error_reporting(E_ALL);
        ini_set('display_errors', '1');
        
        // Simple autoloader for App classes
        spl_autoload_register(function ($class) {
            if (strpos($class, 'App\\') === 0) {
                $path = str_replace('\\', '/', $class);
                $file = APP_PATH . '/' . substr($path, strlen('App/')) . '.php';
                if (file_exists($file)) {
                    require $file;
                }
            }
        });
    }
}

Bootstrap::init();
