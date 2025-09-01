import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Declaration from "@/models/declaration"

interface DevolutionModalProps {
    isOpen: boolean
    onClose: () => void
    declaration: Declaration | undefined
    onConfirm: (declarationId: number, newStatus: string) => Promise<void>
}

export default function DevolutionModal({ isOpen, onClose, declaration, onConfirm }: DevolutionModalProps) {
    const [selectedStatus, setSelectedStatus] = useState<string>("")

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

    const handleConfirm = async () => {
        if (declaration && selectedStatus) {
            await onConfirm(declaration.id, selectedStatus)
            onClose()
        }
    }

    const handleClose = () => {
        setSelectedStatus("")
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold text-gray-900">
                        Devolver Declaração
                    </DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                    {declaration ? (
                        <>
                            <div className="space-y-3">
                                <p className="text-sm text-gray-700">
                                    Você está prestes a devolver a declaração 
                                    <span className="font-medium"> #{declaration.number} </span>
                                    do tipo 
                                    <span className="font-medium"> 
                                        {declaration.type === "DO" 
                                          ? " Declaração de Óbito" 
                                          : " Declaração de Nascido Vivo"
                                        } 
                                    </span>.
                                </p>
                                
                                <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                                    <p className="text-xs text-gray-600 mb-1">Status atual:</p>
                                    <span className={`${status[declaration.status]?.style || 'bg-gray-100 text-gray-800 border border-gray-200'} 
                                        px-2 py-1 rounded-full text-xs font-medium`}
                                    >
                                        {status[declaration.status]?.label || declaration.status}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-medium text-gray-900">
                                    Selecione o novo status para a devolução:
                                </label>
                                <div className="space-y-2">
                                    {Object.entries(status).map(([key, statusInfo]) => (
                                        <label key={key} className="flex items-center space-x-3 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="devolutionStatus"
                                                value={key}
                                                checked={selectedStatus === key}
                                                onChange={(e) => setSelectedStatus(e.target.value)}
                                                className="form-radio h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            />
                                            <span className={`${statusInfo.style} px-2 py-1 rounded-full text-xs font-medium`}>
                                                {statusInfo.label}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="flex justify-end gap-2">
                                <Button 
                                    variant="outline"
                                    onClick={handleClose}
                                >
                                    Cancelar
                                </Button>
                                <Button 
                                    variant="default"
                                    onClick={handleConfirm}
                                >
                                    Confirmar Devolução
                                </Button>
                            </div>
                        </>
                    ) : (
                        <p className="text-sm text-gray-700">
                            Nenhuma declaração selecionada para devolução.
                        </p>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
