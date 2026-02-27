<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TransactionController;

// =========================
// PRUEBA
// =========================
Route::get('/test', function () {
    return response()->json([
        'message' => 'API funcionando'
    ]);
});

// =========================
// AUTH
// =========================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// =========================
// RUTAS PROTEGIDAS
// =========================
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/transactions', [TransactionController::class, 'index']);

});