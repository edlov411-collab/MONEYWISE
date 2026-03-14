<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;
class CategoryController extends Controller
{
    // =========================
    // LISTAR CATEGORÍAS
    // =========================
public function index(Request $request)
{
    $query = Category::where(function($q) use ($request) {
        $q->where('user_id', $request->user()->id)
          ->orWhereNull('user_id');
    });

    if ($request->has('type')) {
        $query->where('type', $request->type);
    }

    return response()->json($query->get());
}

    // =========================
    // CREAR CATEGORÍA
    // =========================
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'type' => 'required|in:income,expense'
        ]);

        $data['user_id'] = $request->user()->id;

        $category = Category::create($data);

        return response()->json([
            'message' => 'Categoría creada',
            'category' => $category
        ], 201);
    }

    // =========================
    // MOSTRAR CATEGORÍA
    // =========================
    public function show(Category $category)
    {
        return response()->json($category);
    }

    // =========================
    // ACTUALIZAR CATEGORÍA
    // =========================
    public function update(Request $request, Category $category)
    {
        $data = $request->validate([
            'name' => 'required|string|max:100',
            'type' => 'required|in:income,expense'
        ]);

        $category->update($data);

        return response()->json([
            'message' => 'Categoría actualizada',
            'category' => $category
        ]);
    }

    // =========================
    // ELIMINAR CATEGORÍA
    // =========================
    public function destroy(Category $category)
    {
        $category->delete();

        return response()->json([
            'message' => 'Categoría eliminada'
        ]);
    }
}
