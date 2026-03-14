<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Transaction;

class Category extends Model
{
    protected $fillable = [
        'name',
        'type',
        'user_id'
    ];

    // Relación con usuario
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relación con transacciones
    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
}