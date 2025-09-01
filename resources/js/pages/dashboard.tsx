import Graph from "@/components/ui/graph"
import AppLayout from "@/layouts/app-layout"
import { dashboard } from "@/routes"
import { type BreadcrumbItem } from "@/types"
import { Head } from "@inertiajs/react"
import { BarChart3, Building, FileText, AlertTriangle, Activity } from "lucide-react"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Painel",
        href: dashboard().url,
    },
]

interface DashboardProps {
    totalInstitutions:  number
    totalDistributions: number
    totalDeclarations:  number
    pendingDevolutions: number
    declarationsByInstitution?: Array<{ instituicao: string; total: number }>
    distributionsByInstitution?: Array<{ instituicao: string; total: number }>
}

export default function Dashboard({ 
    totalInstitutions,
    totalDistributions,
    totalDeclarations,
    pendingDevolutions,
    declarationsByInstitution = [],
    distributionsByInstitution = []
}: DashboardProps) {

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Painel" />
            
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-6 bg-card">
                <div className="space-y-1">
                    <div className="flex items-center gap-1">
                        <Activity className="h-6 w-6 mr-2 text-primary" />
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Área do Fiscal Sanitário
                        </h1>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Painel de controle e monitoramento do sistema.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <Building className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Instituições</p>
                                <p className="text-2xl font-bold text-blue-600">{totalInstitutions}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <BarChart3 className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Distribuições</p>
                                <p className="text-2xl font-bold text-green-600">{totalDistributions}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <FileText className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Declarações</p>
                                <p className="text-2xl font-bold text-purple-600">{totalDeclarations}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 rounded-lg">
                                <AlertTriangle className="h-5 w-5 text-orange-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-600">Devoluções Pendentes</p>
                                <p className="text-2xl font-bold text-orange-600">{pendingDevolutions}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-lg border">
                        <h2 className="text-lg font-semibold mb-4 text-gray-800">Declarações por Instituição</h2>
                        <Graph 
                            data={declarationsByInstitution} 
                            type="bar" 
                            dataKey="total" 
                            xKey="instituicao" 
                            color="#8b5cf6"
                        />
                    </div>

                    <div className="bg-white p-6 rounded-lg border">
                        <h2 className="text-lg font-semibold mb-4 text-gray-800">Distribuições por Instituição</h2>
                        <Graph 
                            data={distributionsByInstitution} 
                            type="bar" 
                            dataKey="total" 
                            xKey="instituicao" 
                            color="#10b981"
                        />
                    </div>
                </div>
            </div>
        </AppLayout>
    )
}
