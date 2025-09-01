<?php

namespace App\Http\Controllers\Distribution;

use App\Http\Controllers\Controller;
use App\Models\Declaration;
use App\Models\Distribution;
use App\Models\Institution;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DistributionController extends Controller {
    public function index() {
        $institutions = Institution::with("distributions")
            ->where("user_id", auth()->id())
            ->get();
        
        return Inertia::render("distributions/distributions", [
            "institutions"  => $institutions,
        ]);
    }
    
    public function store(Request $request) {
        $initial = $request->initial_number;
        $final = $request->final_number;
        
        $existingNumbers = Declaration::whereBetween("number", [$initial, $final])
            ->where("type", $request->type)
            ->pluck("number")
            ->toArray();
        
        if (!empty($existingNumbers)) {
            $numbersStr = implode(", ", $existingNumbers);
            return redirect()->back()->withErrors([
                "distribution" => "Já existem declarações cadastradas com os números: 
                {$existingNumbers[0]} - {$existingNumbers[count($existingNumbers) - 1]}. 
                Escolha um intervalo diferente."
            ]);
        }
        
        try {
            DB::transaction(function () use ($request, $initial, $final) {
                $distribution = Distribution::create([
                    "institution_id" => $request->institution_id,
                    "type"           => $request->type,
                    "initial_number" => $initial,
                    "final_number"   => $final,
                    "delivery_date"  => $request->delivery_date,
                    "delivered_by"   => auth()->id(),
                ]);
                
                for ($i = $initial; $i <= $final; $i++) {
                    Declaration::create([
                        "institution_id" => $request->institution_id,
                        "distribution_id" => $distribution->id,
                        "type"           => $request->type,
                        "number"         => $i,
                        "status"         => "unused",
                        "delivery_date"  => $request->delivery_date,
                        "created_by"     => auth()->id(),
                    ]);
                }
            });
            
            return redirect()->back()->with("success", "Distribuição salva!");
        } catch (\Exception $e) {
            return redirect()->back()->withErrors([
                "distribution" => "Erro ao salvar a distribuição. Tente novamente."
            ]);
        }
    }
}