<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DiscoverController;
use App\Http\Controllers\EvolutionController;
use App\Http\Controllers\RegionController;
use App\Http\Controllers\TeamController;

// Public routes
Route::get('/', function () {
    return inertia('Welcome');
})->name('welcome');

// Protected routes (require authentication)
Route::middleware(['auth:sanctum', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Discover routes
    Route::get('/discover', [DiscoverController::class, 'index'])->name('discover.index');
    Route::get('/discover/{id}', [DiscoverController::class, 'show'])->name('discover.show');
    
    // Evolution routes
    Route::get('/evolution', [EvolutionController::class, 'index'])->name('evolution.index');
    Route::get('/evolution/{id}', [EvolutionController::class, 'show'])->name('evolution.show');
    
    // Region routes
    Route::get('/regions', [RegionController::class, 'index'])->name('regions.index');
    Route::get('/regions/{id}', [RegionController::class, 'show'])->name('regions.show');
    
    // Team CRUD routes
    Route::get('/team', [TeamController::class, 'index'])->name('team.index');
    Route::post('/team', [TeamController::class, 'store'])->name('team.store');
    Route::get('/team/{id}/edit', [TeamController::class, 'edit'])->name('team.edit');
    Route::put('/team/{id}', [TeamController::class, 'update'])->name('team.update');
    Route::delete('/team/{id}', [TeamController::class, 'destroy'])->name('team.destroy');
});

// Breeze auth routes will be added automatically
