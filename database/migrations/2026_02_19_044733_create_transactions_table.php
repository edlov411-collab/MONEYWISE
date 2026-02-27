<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('transactions', function (Blueprint $table) {
        $table->id();

        // Relación con usuario
        $table->foreignId('user_id')
              ->constrained()
              ->onDelete('cascade');

        // Relación con categoría
        $table->foreignId('category_id')
              ->constrained()
              ->onDelete('cascade');

        // Tipo de movimiento
        $table->enum('type', ['income', 'expense']);

        // Monto
        $table->decimal('amount', 10, 2);

        // Descripción opcional
        $table->string('description')->nullable();

        // Fecha del movimiento
        $table->date('transaction_date');

        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
