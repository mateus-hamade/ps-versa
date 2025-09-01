import { useForm, usePage } from "@inertiajs/react"
import { useEffect } from "react"

import { 
    Dialog, 
    DialogClose, 
    DialogContent, 
    DialogDescription,
    DialogFooter,
    DialogTitle,
    DialogTrigger 
} from "@/components/ui/dialog"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"

import inputs from "@/models/distribution"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Institution } from "@/models/institution"
import { Button } from "@/components/ui/button"

type LinkDistributionsProps = {
    isModalOpen: boolean
    setIsModalOpen: (open: boolean) => void
    selectedInstitution?: Institution
    setSelectedInstitution: (institution?: Institution) => void
}

export function LinkDistributions({
    isModalOpen,
    setIsModalOpen,
    selectedInstitution,
    setSelectedInstitution
}: LinkDistributionsProps) {
    const { errors } = usePage().props
    const { data, setData, post, processing, reset } = useForm({
        institution_id: '',
        type: '',
        initial_number: '',
        final_number: '',
        delivery_date: '',
    })

    useEffect(() => {
        if (selectedInstitution) {
            setData('institution_id', selectedInstitution.id.toString())
        }
    }, [selectedInstitution, setData])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!selectedInstitution) return
        
        post('/distributions', {
            onSuccess: () => {
                setIsModalOpen(false)
                setSelectedInstitution(undefined)
                reset()
            }
        })
    }

    const handleInputChange = (name: string, value: string) => {
        setData(name as keyof typeof data, value)
    }


    return (
        <Dialog
            open={isModalOpen}
            onOpenChange={setIsModalOpen}    
        >
            <DialogTrigger asChild>
                
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>Cadastrar distribuição</DialogTitle>
                <DialogDescription>
                    Cadaste uma nova distribuição para a instituição selecionada.
                </DialogDescription>

                {errors.distribution && (
                    <Alert variant="destructive">
                        <AlertDescription>
                            {errors.distribution}
                        </AlertDescription>
                    </Alert>
                )}

                {selectedInstitution && (
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border">
                        <span className="text-sm text-cyan-700">
                            Instituição selecionada: <strong>{selectedInstitution.name}</strong>
                        </span>
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                >
                    <>
                        {inputs.map((input) => (
                            <div key={input.id} className="grid gap-2">
                                <Label htmlFor={input.id} className="sr-only">
                                    {input.label}
                                </Label>
                                {input.type === "select" ? (
                                    <Select 
                                        value={data[input.name as keyof typeof data]}
                                        onValueChange={(value: string) => handleInputChange(input.name, value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder={input.placeholder} />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {input.options?.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                ) : (
                                    <Input
                                        id={input.id}
                                        type={input.type}
                                        name={input.name}
                                        placeholder={input.placeholder}
                                        autoComplete={input.autoComplete}
                                        required={input.required}
                                        disabled={input.disabled}
                                        value={data[input.name as keyof typeof data]}
                                        onChange={(e) => handleInputChange(input.name, e.target.value)}
                                    />
                                )}
                            </div>
                        ))}

                        <DialogFooter className="gap-2">
                            <DialogClose asChild>
                                <Button variant="secondary">
                                    Cancelar
                                </Button>
                            </DialogClose>

                            <Button 
                                variant="default" 
                                type="submit"
                                disabled={!selectedInstitution || processing}
                            >
                                Salvar Distribuição
                            </Button>
                        </DialogFooter>
                    </>
                </form>

            </DialogContent>
        </Dialog>
    )
}