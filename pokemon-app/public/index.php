<?php

/**
    * Pokemon App Entry Point
    * Simple router that serves pages
 */

$requestUri = $_SERVER['REQUEST_URI'];
$basePath = __DIR__;

// Route to home/welcome page
if ($requestUri === '/' || $requestUri === '' || $requestUri === '/index.php') {
    include __DIR__ . '/welcome.html';
    exit;
}

// Route to discover
if (strpos($requestUri, '/discover') === 0) {
    include __DIR__ . '/welcome.html';
    exit;
}

// Route to evolution
if (strpos($requestUri, '/evolution') === 0) {
    include __DIR__ . '/welcome.html';
    exit;
}

// Route to regions
if (strpos($requestUri, '/regions') === 0) {
    include __DIR__ . '/welcome.html';
    exit;
}

// Route to team
if (strpos($requestUri, '/team') === 0) {
    include __DIR__ . '/welcome.html';
    exit;
}

// Default: show welcome
include __DIR__ . '/welcome.html';
