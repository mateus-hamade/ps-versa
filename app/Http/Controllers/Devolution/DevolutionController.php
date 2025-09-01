<?php

namespace App\Http\Controllers\Devolution;

use App\Http\Controllers\Controller;
use App\Models\Declaration;
use App\Models\Distribution;
use App\Models\Institution;
use App\Models\Devolution;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DevolutionController extends Controller {
    public function index() {
        $institutions = Institution::with([
            "user",
            "distributions.user",
            "distributions.declarations.user",
            "distributions.declarations.devolutions",
            "distributions.devolutions"
        ])->get();

        return Inertia::render("devolutions/devolutions", [
            "institutions" => $institutions
        ]);
    }

    public function store(Request $request) {
        $declaration = Declaration::findOrFail($request->input("declaration_id"));

        $devolution = Devolution::create([
            "distribution_id" => $declaration->distribution_id,
            "declaration_id" => $declaration->id,
            "status" => $request->input("status"),
            "return_date" => now()->toDateString()
        ]);

        return back()->with("message", "Devolução registrada com sucesso!");
    }
}
