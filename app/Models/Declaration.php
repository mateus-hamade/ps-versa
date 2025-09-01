<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Declaration extends Model {
  use HasFactory;

  protected $fillable = [
    "id",
    "type",
    "number",
    "status",
    "institution_id",
    "distribution_id",
    "delivery_date",
    "return_date",
    "created_by",
  ];

  public function institution() {
    return $this->belongsTo(Institution::class);
  }

  public function distribution() {
    return $this->belongsTo(Distribution::class);
  }

  public function user() {
    return $this->belongsTo(User::class, "created_by");
  }

  public function devolutions() {
    return $this->hasMany(Devolution::class);
  }
}