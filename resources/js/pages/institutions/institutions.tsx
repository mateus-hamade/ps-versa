import { useState } from "react"

import { Form, Head } from "@inertiajs/react"
import { type BreadcrumbItem } from "@/types"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import AppLayout from "@/layouts/app-layout"

import { 
    Dialog, 
    DialogClose, 
    DialogContent, 
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger 
} from "@/components/ui/dialog"
import Table from "@/components/ui/table"
import InstitutionController from "@/actions/App/Http/Controllers/Institution/InstitutionController"

import { Institution } from "@/models/institution"
import { inputs } from "@/models/institution"
import { Home, Plus } from "lucide-react"

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Instituições", href: "/institutions" },
]

export default function Institutions({ institutions }: { institutions: Institution[] }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Instituições" />

            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-6 bg-card">
                <div className="space-y-1">
                    <div className="flex items-center gap-1">
                        <Home className="h-6 w-6 mr-2 text-primary" />
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Instituições
                        </h1>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Visualize e gerencie todas as instituições cadastradas.
                    </p>
                </div>

                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogTrigger asChild>
                        <Button className="self-start" onClick={() => setIsModalOpen(true)}>
                            <Plus className=" h-4 w-4" />  
                            Cadastrar instituição
                        </Button>
                    </DialogTrigger>

                    <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Cadastrar instituição</DialogTitle>
                            <DialogDescription>
                                Preencha os campos abaixo para adicionar uma nova instituição.
                            </DialogDescription>
                        </DialogHeader>

                        <Form
                            {...InstitutionController.store.form()}
                            disableWhileProcessing
                            className="flex flex-col gap-5"
                            onSuccess={() => setIsModalOpen(false)}
                        >
                            {inputs.map((input) => (
                                <div key={input.id} className="grid gap-2">
                                    <Label htmlFor={input.id} className="text-sm font-medium">
                                        {input.label}
                                    </Label>
                                    <Input
                                        id={input.id}
                                        type={input.type as "text" | "number" | "date" | "select"}
                                        name={input.name}
                                        placeholder={input.placeholder}
                                        autoComplete={input.autoComplete}
                                        required={input.required}
                                    />
                                </div>
                            ))}

                            <DialogFooter className="gap-2 pt-2">
                                <DialogClose asChild>
                                    <Button variant="outline">Cancelar</Button>
                                </DialogClose>
                                <Button type="submit">Salvar Instituição</Button>
                            </DialogFooter>
                        </Form>
                    </DialogContent>
                </Dialog>

                <div className="rounded-lg border bg-background p-2">
                    <Table
                        columns={[
                            { key: "name", label: "Nome" },
                            { key: "code", label: "Código/CNPJ" },
                            { key: "address", label: "Endereço" },
                            { key: "phone", label: "Telefone" },
                            { key: "email", label: "Email" },
                        ]}
                        data={institutions.map(institution => ({
                            name: institution.name || "—",
                            code: institution.code || "—",
                            address: institution.address || "—",
                            phone: institution.phone || "—",
                            email: institution.email || "—",
                        }))}
                    />
                </div>
            </div>
        </AppLayout>
    )
}