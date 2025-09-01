<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Devolution extends Model {
    use HasFactory;

    protected $fillable = [
        "distribution_id",
        "declaration_id",
        "status",
        "return_date",
    ];

    public function distribution() {
        return $this->belongsTo(Distribution::class);
    }

    public function declaration() {
        return $this->belongsTo(Declaration::class);
    }
}
