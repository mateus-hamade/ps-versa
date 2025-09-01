import Inputs from "./input"
import { Institution } from "./institution"
import Declaration from "./declaration"
import Devolution from "./devolution"
import { User } from "./user"

export interface Distribution {
    id:             number
    institution_id: number
    delivered_by:   number
    type:           "DO" | "DNV"
    initial_number: number
    final_number:   number
    delivery_date:  string
    created_at:     string
    updated_at:     string
    institution?:   Institution
    user?:          User
    declarations?:  Declaration[]
    devolutions?:   Devolution[]
}

const inputs: Inputs[] = [
    {
        id: "type",
        label: "Tipo de Declaração",
        type: "select",
        name: "type",
        placeholder: "Tipo de Declaração (DO ou DNV)",
        autoComplete: "off",
        required: true,
        options: [
            { value: "DO", label: "Declaração de Óbito (DO)" },
            { value: "DNV", label: "Declaração de Nascido Vivo (DNV)" },
        ]
    },
    {
        id: "initial_number",
        label: "Número Inicial",
        type: "number",
        name: "initial_number",
        placeholder: "Número Inicial do Bloco",
        autoComplete: "off",
        required: true,
    },
    {
        id: "final_number",
        label: "Número Final",
        type: "number",
        name: "final_number",
        placeholder: "Número Final do Bloco",
        autoComplete: "off",
        required: true,
    },
    {
        id: "delivery_date",
        label: "Data de Entrega",
        type: "date",
        name: "delivery_date",
        placeholder: "Data de Entrega do Bloco",
        autoComplete: "off",
        required: true,
    },
]

export default inputs