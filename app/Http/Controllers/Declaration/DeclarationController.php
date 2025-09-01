<?php

namespace App\Http\Controllers\Declaration;

use App\Http\Controllers\Controller;
use Inertia\Inertia;

class DeclarationController extends Controller {
    public function index() {
        return Inertia::render("declarations/declarations");
    }
}
