import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Institution } from "@/models/institution"
import { Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Declaration from "@/models/declaration"
import DevolutionModal from "./devolution-modal"
import { router } from "@inertiajs/react"

interface LinkDevolutionProps {
    isOpen: boolean
    onClose: () => void
    institution: Institution
}

export default function LinkDevolution({ isOpen, onClose, institution }: LinkDevolutionProps) {
    const [isDevolutionOpen, setIsDevolutionOpen] = useState(false)
    const [selectedDeclaration, setSelectedDeclaration] = useState<Declaration | undefined>(undefined)

    const handleDevolutionConfirm = async (declarationId: number, newStatus: string) => {
        if (!declarationId || !newStatus) return

        console.log('Dados recebidos:', { declarationId, newStatus })
        
        router.post("/devolutions", {
            declaration_id: declarationId,
            status: newStatus
        }, {
            onSuccess: () => {
                setIsDevolutionOpen(false)
                setSelectedDeclaration(undefined)
                onClose()
            },
        })
    }

    const status = {
        "used": {
            "label": "Usada",
            "style": "bg-emerald-100 text-emerald-800 border border-emerald-200"
        },
        "unused": {
            "label": "Não Usada",
            "style": "bg-amber-100 text-amber-800 border border-amber-200"
        },
        "canceled": {
            "label": "Cancelada",
            "style": "bg-rose-100 text-rose-800 border border-rose-200"
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Building className="h-5 w-5" />
                        Distribuições - {institution.name}
                    </DialogTitle>
                </DialogHeader>

                <div className="flex flex-col h-full">
                    <h3 className="text-lg font-semibold text-gray-900">Distribuições Disponíveis</h3>
                    <p className="text-sm text-gray-600">Selecione as declarações que deseja devolver</p>
                    
                    <div className="flex-1 overflow-y-auto pr-2 space-y-4 py-4">
                        { institution.distributions && institution.distributions.length > 0 ? (
                            <>
                                {institution.distributions.map(distribution => {
                                    const hasDevolutions = distribution.declarations?.some(
                                        declaration => declaration.devolutions && declaration.devolutions.length > 0
                                    );

                                    return (
                                        <div key={distribution.id} 
                                            className="border border-gray-200 rounded-xl p-5"
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="font-semibold text-gray-900">
                                                        {distribution.type === "DO" 
                                                            ? "Declaração de Óbito" 
                                                            : "Declaração de Nascido Vivo"
                                                        }
                                                    </span>
                                                    {hasDevolutions && (
                                                        <Badge variant="secondary" className="bg-green-100 text-green-800 border border-green-200">
                                                            Com devoluções
                                                        </Badge>
                                                    )}
                                                </div>
                                                <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                                                    Nº {distribution.initial_number} - {distribution.final_number}
                                                </Badge>
                                            </div>
                                            
                                            <div className="bg-gray-50 rounded-lg p-2">
                                                <h4 className="text-sm font-medium text-gray-700 mb-3">
                                                    Declarações Associadas
                                                </h4>
                                                <div className="max-h-[150px] overflow-y-auto space-y-2">
                                                    { distribution.declarations && distribution.declarations.length > 0 ? (
                                                        <>
                                                            { distribution.declarations.map((declaration) => {
                                                                const hasDevolution = declaration.devolutions && declaration.devolutions.length > 0;
                                                                return (
                                                                    <div key={declaration.id} 
                                                                        className="flex items-center justify-between gap-3 p-3 bg-white rounded-lg border border-gray-100"
                                                                    >
                                                                        <div className="flex items-center gap-3 flex-1">
                                                                            <span className="text-sm font-medium text-gray-900">
                                                                                Declaração #{declaration.number}
                                                                            </span>
                                                                            {!hasDevolution && (
                                                                                <Badge variant="secondary" className={`${status[declaration.status].style}`}>
                                                                                    {status[declaration.status].label}
                                                                                </Badge>
                                                                            )}
                                                                            {hasDevolution && declaration.devolutions && (
                                                                                <div className="flex items-center gap-2">
                                                                                    <Badge variant="secondary" className="bg-blue-100 text-blue-800 border border-blue-200">
                                                                                        Devolvida em {new Date(declaration.devolutions[0].return_date).toLocaleDateString("pt-BR")}
                                                                                    </Badge>
                                                                                    <Badge variant="secondary" className={`${status[declaration.devolutions[0].status].style}`}>
                                                                                        {status[declaration.devolutions[0].status].label}
                                                                                    </Badge>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                        {!hasDevolution && (
                                                                            <Button 
                                                                                variant="outline" 
                                                                                size="sm"
                                                                                className="text-xs px-3 py-1 h-7 flex-shrink-0"
                                                                                onClick={() => {
                                                                                    setSelectedDeclaration(declaration)
                                                                                    setIsDevolutionOpen(true)
                                                                                }}
                                                                            >
                                                                                Devolver
                                                                            </Button>
                                                                        )}
                                                                    </div>
                                                                )
                                                            })}
                                                        </>
                                                    ) : (
                                                        <div className="flex items-center justify-center py-6">
                                                            <p className="text-sm text-gray-500">
                                                                <span className="font-medium">Nenhuma declaração</span> associada a esta distribuição
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <Building className="h-8 w-8 text-gray-400" />
                                </div>
                                <h4 className="text-sm font-medium text-gray-900 mb-1">
                                    Nenhuma distribuição disponível
                                </h4>
                                <p className="text-sm text-gray-500">
                                    Esta instituição ainda não possui distribuições cadastradas.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <DevolutionModal
                    isOpen={isDevolutionOpen}
                    onClose={() => setIsDevolutionOpen(false)}
                    declaration={selectedDeclaration}
                    onConfirm={handleDevolutionConfirm}
                />
            </DialogContent>
        </Dialog>
    )
}
