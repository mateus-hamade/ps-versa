<?php 

use App\Http\Controllers\Devolution\DevolutionController;

Route::get("/devolutions", [DevolutionController::class, "index"])->name("devolution");
Route::post('/devolutions', [DevolutionController::class, "store"])->name("devolution.store");