<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\CategoryController;


// PRUEBA API
Route::get('/test', function () {
    return response()->json([
        'message' => 'API funcionando'
    ]);
});


// AUTH
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);


// PERFIL PROTEGIDO
Route::middleware('auth:sanctum')->get('/perfil', function (Request $request) {
    return response()->json([
        'usuario' => $request->user()
    ]);
});


// RUTAS PROTEGIDAS
Route::middleware('auth:sanctum')->group(function () {
    // TRANSACTIONS
    Route::get('/transactions', [TransactionController::class, 'index']);
    Route::post('/transactions', [TransactionController::class, 'store']);
    Route::get('/transactions/{transaction}', [TransactionController::class, 'show']);
    Route::put('/transactions/{transaction}', [TransactionController::class, 'update']);
    Route::delete('/transactions/{transaction}', [TransactionController::class, 'destroy']);
    
    
    Route::get('/summary', [TransactionController::class, 'summary']);
    // CATEGORIES
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::put('/categories/{category}', [CategoryController::class, 'update']);
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);
});


// EJERCICIO PARÁMETROS
Route::get('/usuario/{nombre}', function ($nombre) {

    $nombreMayus = strtoupper($nombre);

    return response()->json([
        'nombre_original' => $nombre,
        'nombre_mayusculas' => $nombreMayus
    ]);

});