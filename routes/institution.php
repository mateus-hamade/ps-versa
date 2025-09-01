<?php 

use App\Http\Controllers\Institution\InstitutionController;

Route::get("/institutions", [InstitutionController::class, "index"])->name("institutions");
Route::post("/institutions", [InstitutionController::class, "store"])->name("institutions.store");