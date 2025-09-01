import { 
    Dialog, 
    DialogContent, 
    DialogDescription,
    DialogTitle,
    DialogTrigger 
} from "@/components/ui/dialog"
import { Distribution } from "@/models/distribution"
import { Institution } from "@/models/institution"

type ViewDistributionsProps = {
    isModalOpen:            boolean
    setIsModalOpen:         (open: boolean) => void
    selectedInstitution?:   Institution
    selectedDistributions?: Distribution[]
}

export function ViewDistributions({
    isModalOpen,
    setIsModalOpen,
    selectedInstitution,
    selectedDistributions
}: ViewDistributionsProps) {
    return (
        <Dialog
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
        >
            <DialogTrigger asChild>
                
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Visualizar declarações</DialogTitle>
                <DialogDescription>
                    Visualize as declarações de óbitos e nascidos vivos para a instituição selecionada.
                </DialogDescription>

                {selectedInstitution && (
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border">
                        <span className="text-sm text-cyan-700">
                            Instituição selecionada: <strong>{selectedInstitution.name}</strong>
                        </span>
                    </div>
                )}

                { selectedDistributions && selectedDistributions.length > 0 ? (
                    <div className="mt-4 max-h-96 space-y-4 overflow-y-auto">
                        {selectedDistributions.map((d) => (
                            <div
                                key={d.id}
                                className="rounded-lg border p-2 space-y-1 text-xs"
                            >
                                <div className="flex items-center gap-1">
                                    <p className="font-bold"> Tipo de declaração: </p>
                                    <span>{d.type === "DO" ? "Óbito (DO)" : "Nascido Vivo (DNV)"}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <p className="font-bold"> Númeração inicial:</p>
                                    <span>{d.initial_number}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <p className="font-bold"> Númeração final:</p>
                                    <span>{d.final_number}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <p className="font-bold"> Distribuído:</p>
                                    <span>{new Date(d.delivery_date).toLocaleDateString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm text-gray-500 text-center mt-4">
                        Nenhuma declaração disponível para a instituição selecionada.
                    </p>
                )}

            </DialogContent>
        </Dialog>
    )
}