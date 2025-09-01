<?php 

use App\Http\Controllers\Distribution\DistributionController;

Route::get("/distributions", [DistributionController::class, "index"])->name("distribution");
Route::post('/distributions', [DistributionController::class, "store"])->name("distribution.store");