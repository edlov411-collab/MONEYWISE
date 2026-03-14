<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Models\User;
use App\Models\Category;

class Transaction extends Model
{
    use HasFactory;

protected $fillable = [
    'user_id',
    'category_id',
    'type',
    'amount',
    'description',
    'transaction_date'
];
// ✅ RELACIÓN CON CATEGORY
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function summary(Request $request)
{
    $user = $request->user();

    $totalIncome = Transaction::where('user_id', $user->id)
        ->where('type', 'income')
        ->sum('amount');

    $totalExpenses = Transaction::where('user_id', $user->id)
        ->where('type', 'expense')
        ->sum('amount');

    $balance = $totalIncome - $totalExpenses;

    return response()->json([
        'total_income' => $totalIncome,
        'total_expenses' => $totalExpenses,
        'balance' => $balance
    ]);
}
}
