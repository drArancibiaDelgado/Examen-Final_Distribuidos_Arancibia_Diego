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
        Schema::create('despachos', function (Blueprint $table) {
            $table->id();
            $table->string('placa', 20)->unique();
            $table->string('estacion', 60);
            $table->string('tipo_combustible',20);
            $table->string('litros')->nullable();
            $table->string('monto')->nullable();
            $table->date('fecha');
            $table->date('hora');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {

        
        Schema::dropIfExists('despachos');
    }
};
