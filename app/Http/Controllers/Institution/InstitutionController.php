<?php

namespace App\Http\Controllers\Institution;

use App\Http\Controllers\Controller;
use App\Models\Institution;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InstitutionController extends Controller {
    public function index() {
        $institutions = Institution::where('user_id', auth()->id())->get();

        return Inertia::render("institutions/institutions", [
            "institutions" => $institutions,
        ]);
    }

    public function show(Institution $institution) {
        // Carrega a instituição com as distribuições e suas declarações
        $institutionWithRelations = Institution::with([
            'user',
            'distributions.user', 
            'distributions.declarations.user',
            'distributions.declarations.devolutions'
        ])->findOrFail($institution->id);

        return response()->json($institutionWithRelations);
    }

    public function store(Request $request) {
        $request->validate([
            "name" => "required|string|max:255",
            "code" => [
                "required",
                "string", 
                "max:20",
                "unique:institutions,code,NULL,id,user_id," . auth()->id()
            ],
            "address" => "nullable|string|max:255",
            "phone" => "nullable|string|max:20",
            "email" => "nullable|email|max:255",
        ]);

        $data = $request->all();
        $data['user_id'] = auth()->id();

        Institution::create($data);

        return redirect()->back()->with("success", "Instituição cadastrada com sucesso!");
    }
}