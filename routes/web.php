<?php

use App\Http\Controllers\CategoryController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CurrenciesController;
use App\Http\Controllers\WalletController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('/', 'dashboard')->name('dashboard');

    Route::post('/currencies', [CurrenciesController::class, 'store']);
    Route::post('/category', [CategoryController::class, 'store']);
    Route::post('/wallet', [WalletController::class, 'store']);
});

require __DIR__ . '/settings.php';
