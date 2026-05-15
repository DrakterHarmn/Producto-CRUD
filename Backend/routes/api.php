<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductoController;
// apiResource genera las 5 rutas CRUD automáticamente:
// GET /api/productos → ProductoController@index
// POST /api/productos → ProductoController@store
// GET /api/productos/{id} → ProductoController@show
// PUT /api/productos/{id} → ProductoController@update
// DELETE /api/productos/{id} → ProductoController@destroy
Route::apiResource('productos', ProductoController::class);

Route::get('/productos', [ProductoController::class, 'index']);
Route::post('/productos', [ProductoController::class, 'store']);
Route::put('/productos/{id}', [ProductoController::class, 'update']);
Route::delete('/productos/{id}', [ProductoController::class, 'destroy']);
