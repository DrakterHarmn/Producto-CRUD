<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('producto', function (Blueprint $table) {

            $table->id(); // id auto incremental

            $table->string('nombre'); // VARCHAR(255)

            $table->float('precio'); // número decimal

            $table->string('imagen'); // URL o nombre de la imagen

            $table->timestamps(); // created_at y updated_at automáticos

        });
    }

    public function down(): void
    {
        Schema::dropIfExists('producto');
    }
};