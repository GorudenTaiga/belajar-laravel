<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DashboardGrafik extends Model
{
    /** @use HasFactory<\Database\Factories\DashboardGrafikFactory> */
    use HasFactory;

    protected $fillable = [
        'created_at',
        'count'
    ];
}