import { useState } from "react"

import { Head } from "@inertiajs/react"
import { type BreadcrumbItem } from "@/types"

import AppLayout from "@/layouts/app-layout"
import Table from "@/components/ui/table"

import { Institution } from "@/models/institution"

import { Eye, Link as LinkIcon, Share2 } from "lucide-react"
import { LinkDistributions } from "./actions/link-distributions"
import { ViewDistributions } from "./actions/view-distributions"

type DistributionsProps = {
    institutions: Institution[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Distribuições",
        href: "/distributions",
    },
]

export default function Distributions({ institutions }: DistributionsProps) {
    const [isLinkOpen, setIsLinkOpen] = useState(false)
    const [isViewOpen, setIsViewOpen] = useState(false)
    const [selectedInstitution, setSelectedInstitution] = useState<Institution>()

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Distribuições" />

            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-6 bg-card">
                <div className="space-y-1">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                            <Share2 className="h-6 w-6 mr-2 text-primary" />
                            <h1 className="text-2xl font-semibold tracking-tight">
                                Distribuições de DO e DNV
                            </h1>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Gerencie todas as distribuições de declarações de óbitos e nascidos vivos.
                        </p>
                    </div>

                    <div className="mt-3 flex items-start gap-2 rounded-md border border-emerald-200
                     bg-emerald-50 p-3 text-sm"
                    >
                        <LinkIcon className="mt-0.5 h-4 w-4 text-emerald-500" />
                        <p className="text-emerald-700">
                            Para cada instituição, você pode cadastrar novas distribuições
                            acessando a ação <strong>Vincular</strong>.
                        </p>
                    </div>

                    <div className="mt-3 flex items-start gap-2 rounded-md border border-emerald-200
                     bg-emerald-50 p-3 text-sm"
                    >
                        <Eye className="mt-0.5 h-4 w-4 text-emerald-500" />
                        <p className="text-emerald-700">
                            Para cada instituição, você pode visualizar as distribuições já vinculadas <strong>Visualizar</strong>.
                        </p>
                    </div>
                </div>

                <LinkDistributions
                    isModalOpen={isLinkOpen}
                    setIsModalOpen={setIsLinkOpen}
                    selectedInstitution={selectedInstitution}
                    setSelectedInstitution={setSelectedInstitution}
                />

                <ViewDistributions
                    isModalOpen={isViewOpen}
                    setIsModalOpen={setIsViewOpen}
                    selectedInstitution={selectedInstitution}
                    selectedDistributions={selectedInstitution?.distributions}
                />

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
                        actions={["link", "view"]}
                        onAction={(action, row) => {
                            if (action === "link") {
                                const institution = institutions.find(
                                    inst =>
                                        inst.name === row.name &&
                                        inst.code === row.code
                                )
                                if (institution) {
                                    setSelectedInstitution(institution)
                                    setIsLinkOpen(true)
                                }
                            }
                            if (action === "view") {
                                const institution = institutions.find(
                                    inst =>
                                        inst.name === row.name &&
                                        inst.code === row.code
                                )
                                if (institution) {
                                    setSelectedInstitution(institution)
                                    setIsViewOpen(true)
                                }
                            }
                        }}
                    />
                </div>
            </div>
        </AppLayout>
    )
}
