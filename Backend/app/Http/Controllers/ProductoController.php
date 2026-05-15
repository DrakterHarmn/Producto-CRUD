<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Producto;

class ProductoController extends Controller
{
    // GET /api/productos
    // Listar todos los productos
    public function index()
    {
        $productos = Producto::all();

        return response()->json($productos, 200);
    }

    // POST /api/productos
    // Crear un nuevo producto
    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'precio' => 'required|numeric|min:0',
            'imagen' => 'required|string',
        ]);

        $producto = Producto::create($request->all());

        return response()->json($producto, 201);
    }

    // GET /api/productos/{id}
    // Mostrar un producto específico
    public function show($id)
    {
        $producto = Producto::findOrFail($id);

        return response()->json($producto, 200);
    }

    // PUT /api/productos/{id}
    // Actualizar producto
    public function update(Request $request, $id)
    {
        $producto = Producto::findOrFail($id);

        $producto->update($request->all());

        return response()->json($producto, 200);
    }

    // DELETE /api/productos/{id}
    // Eliminar producto
    public function destroy($id)
    {
        $producto = Producto::findOrFail($id);

        $producto->delete();

        return response()->json([
            'msg' => 'Producto eliminado'
        ], 200);
    }
}