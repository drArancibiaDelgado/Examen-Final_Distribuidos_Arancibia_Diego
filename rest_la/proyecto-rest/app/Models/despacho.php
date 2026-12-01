<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class despacho extends Model
{
    use HasFactory;
    protected $table = 'despachos';   

    protected $fillable = ['placa', 'estacion', 'tipo_combustible','litros','monto','fecha','hora'];
}
