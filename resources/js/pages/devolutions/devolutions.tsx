import { useState } from "react"
import { Head } from "@inertiajs/react"
import { Eye, Undo2 } from "lucide-react"
import { type BreadcrumbItem } from "@/types"

import AppLayout from "@/layouts/app-layout"
import Table from "@/components/ui/table"

import { Institution } from "@/models/institution"
import LinkDevolution from "./actions/link-devolution"

type DevolutionsProps = {
    institutions: Institution[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Devoluções",
        href: "/devolutions",
    },
]

export default function Devolutions({ institutions }: DevolutionsProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedInstitution, setSelectedInstitution] = useState<Institution>()

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Devoluções" />

            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-6 bg-card">
                <div className="space-y-1">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                                <Undo2 className="h-6 w-6 mr-2 text-primary" />
                                <h1 className="text-2xl font-semibold tracking-tight">
                                    Devoluções de Declarações
                                </h1>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Gerencie todas as devoluções de declarações de óbitos e nascidos vivos.
                        </p>
                    </div>

                    <div className="mt-3 flex items-start gap-2 rounded-md border border-emerald-200
                     bg-emerald-50 p-3 text-sm"
                    >
                        <Eye className="mt-0.5 h-4 w-4 text-emerald-500" />
                        <p className="text-emerald-700">
                            Clique em <strong>Visualizar</strong> para ver os detalhes completos de cada devolução.
                        </p>
                    </div>
                </div>

                <div className="rounded-lg border bg-background p-2">
                    <Table
                        columns={[
                            { key: "name", label: "Nome" },
                            { key: "code", label: "Código/CNPJ" },
                            { key: "address", label: "Endereço" },
                            { key: "phone", label: "Telefone" },
                            { key: "email", label: "Email" },
                            { key: "devolutions", label: "Devoluções" },
                        ]}
                        data={institutions.map(institution => {
                            let totalDevolutions = 0;
                            
                            if (institution.distributions) {
                                institution.distributions.forEach(distribution => {
                                    if (distribution.declarations) {
                                        distribution.declarations.forEach(declaration => {
                                            if (declaration.devolutions && declaration.devolutions.length > 0) {
                                                totalDevolutions += declaration.devolutions.length;
                                            }
                                        });
                                    }
                                });
                            }

                            return {
                                name: institution.name || "—",
                                code: institution.code || "—",
                                address: institution.address || "—",
                                phone: institution.phone || "—",
                                email: institution.email || "—",
                                devolutions: totalDevolutions > 0 ? `${totalDevolutions} devoluções` : "Nenhuma",
                            }
                        })}
                        actions={["view"]}
                        onAction={(action, row) => {
                            if (action === "view") {
                                const institution = institutions.find(
                                    inst => inst.name === row.name && inst.code === row.code
                                )

                                if (institution) {
                                    setSelectedInstitution(institution)
                                    setIsOpen(true)
                                }
                            }
                        }}
                    />
                </div>
            </div>

            { selectedInstitution && (
                <LinkDevolution
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                    institution={selectedInstitution}
                />
            )}
        </AppLayout>
    )
}
