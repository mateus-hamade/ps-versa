<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Institution;

class Distribution extends Model {
    use HasFactory;

    protected $fillable = [
        "institution_id",
        "type", 
        "initial_number",
        "final_number",
        "delivery_date",
        "delivered_by",
    ];

    public function institution() {
        return $this->belongsTo(Institution::class);
    }

    public function user() {
        return $this->belongsTo(User::class, "delivered_by");
    }

    public function declarations() {
        return $this->hasMany(Declaration::class);
    }

    public function devolutions() {
        return $this->hasMany(Devolution::class);
    }
}