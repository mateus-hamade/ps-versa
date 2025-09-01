<?php

namespace App\Http\Controllers;

use App\Models\Institution;
use App\Models\Distribution;
use App\Models\Declaration;
use App\Models\Devolution;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller {
  public function index() {
    $dashboardData = [
      "totalInstitutions" => Institution::count(),
      "totalDistributions" => Distribution::count(),
      "totalDeclarations" => Declaration::count(),
      "pendingDevolutions" => Devolution::where("status", "unused")->count(),
      "declarationsByInstitution" => $this->getDeclarationsByInstitution(),
      "distributionsByInstitution" => $this->getDistributionsByInstitution(),
    ];

    return Inertia::render("dashboard", $dashboardData);
  }

    private function getDeclarationsByInstitution() {
      return Declaration::join('distributions', 'declarations.distribution_id', '=', 'distributions.id')
        ->join('institutions', 'distributions.institution_id', '=', 'institutions.id')
        ->select('institutions.name as instituicao', DB::raw('COUNT(declarations.id) as total'))
        ->groupBy('institutions.id', 'institutions.name')
        ->orderBy('total', 'desc')
        ->limit(10)
        ->get();
    }

    private function getDistributionsByInstitution() {
      return Distribution::join('institutions', 'distributions.institution_id', '=', 'institutions.id')
        ->select('institutions.name as instituicao', DB::raw('COUNT(distributions.id) as total'))
        ->groupBy('institutions.id', 'institutions.name')
        ->orderBy('total', 'desc')
        ->limit(10)
        ->get();
    }
}
