<?php 

use App\Http\Controllers\Institution\InstitutionController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get("/institutions", [InstitutionController::class, "index"])->name("institutions");
    Route::get("/institutions/{institution}", [InstitutionController::class, "show"])->name("institutions.show");
    Route::post("/institutions", [InstitutionController::class, "store"])->name("institutions.store");
});