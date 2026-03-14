<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaction;

class TransactionController extends Controller
{

    // =========================
    // LISTAR TRANSACCIONES
    // =========================
    public function index(Request $request)
    {
        return $request->user()
            ->transactions()
            ->with('category')
            ->latest()
            ->get();
    }

    // =========================
    // CREAR TRANSACCIÓN
    // =========================
    public function store(Request $request)
    {
        $data = $request->validate([
            'type' => 'required|in:income,expense',
            'amount' => 'required|numeric|min:0.01',
            'description' => 'nullable|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'transaction_date' => 'required|date'
        ]);

        $data['user_id'] = $request->user()->id;

        $transaction = Transaction::create($data);

        return response()->json([
            'message' => 'Transacción creada correctamente',
            'transaction' => $transaction
        ], 201);
    }

    // =========================
    // MOSTRAR UNA TRANSACCIÓN
    // =========================
    public function show(Request $request, Transaction $transaction)
    {
        if ($transaction->user_id !== $request->user()->id) {
            return response()->json([
                'error' => 'No autorizado'
            ], 403);
        }

        return response()->json($transaction);
    }

    // =========================
    // ACTUALIZAR TRANSACCIÓN
    // =========================
    public function update(Request $request, Transaction $transaction)
    {
        if ($transaction->user_id !== $request->user()->id) {
            return response()->json([
                'error' => 'No autorizado'
            ], 403);
        }

        $data = $request->validate([
            'type' => 'required|in:income,expense',
            'amount' => 'required|numeric|min:0.01',
            'description' => 'nullable|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'transaction_date' => 'required|date'
        ]);

        $transaction->update($data);

        return response()->json([
            'message' => 'Transacción actualizada',
            'transaction' => $transaction
        ]);
    }

    // =========================
    // ELIMINAR TRANSACCIÓN
    // =========================
    public function destroy(Request $request, Transaction $transaction)
    {
        if ($transaction->user_id !== $request->user()->id) {
            return response()->json([
                'error' => 'No autorizado'
            ], 403);
        }

        $transaction->delete();

        return response()->json([
            'message' => 'Transacción eliminada'
        ]);
    }

}