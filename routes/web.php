<?php

use App\Http\Controllers\TestingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/testing', [TestingController::class, 'index'])->name('testing');
Route::post('/create/testing', [TestingController::class, 'store'])->name('createTesting');
Route::get('/testing/edit/{id}', [TestingController::class, 'edit'])->name('editTesting');
Route::put('/update/testing/{id}', [TestingController::class, 'update'])->name('updateTesting');
Route::get('/delete/testing/{id}', [TestingController::class, 'destroy'])->name('deleteTesting');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';