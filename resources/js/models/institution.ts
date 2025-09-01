import { Distribution } from "./distribution";
import { User } from "./user";

export interface Institution {
    id: number;
    name: string;
    code: string;
    address?: string;
    phone?: string;
    email?: string;
    user_id: number;
    created_at: string;
    updated_at: string;
    user?: User;
    distributions?: Distribution[];
}

export const inputs = [{
    id: "name",
    type: "text",
    name: "name",
    label: "Nome da Instituição",
    placeholder: "Nome da Instituição",
    autoComplete: "organization",
    required: true,
}, {
    id: "code",
    type: "text",
    name: "code",
    label: "Código/CNPJ",
    placeholder: "Código/CNPJ",
    autoComplete: "off",
    required: true,
}, {
    id: "address",
    type: "text",
    name: "address",
    label: "Endereço",
    placeholder: "Endereço",
    autoComplete: "street-address",
}, {
    id: "phone",
    type: "tel",
    name: "phone",
    label: "Telefone",
    placeholder: "Telefone",
    autoComplete: "tel",
}, {
    id: "email",
    type: "email",
    name: "email",
    label: "Email de Contato",
    placeholder: "Email de Contato",
    autoComplete: "email",
}]