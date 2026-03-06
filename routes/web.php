<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CurrenciesController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('/', 'dashboard')->name('dashboard');
    // Route::inertia('/currencies', 'currencies')->name('currencies');
    Route::post('/currencies', [CurrenciesController::class, 'store'])->name('currencies.store');
});

require __DIR__ . '/settings.php';
