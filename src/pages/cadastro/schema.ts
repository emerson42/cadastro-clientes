import * as yup from "yup"
import type ClienteResponse from "../home/types"

// Campos do formulário: todos do ClienteResponse, menos o id (gerado pela API)
export type ClienteForm = Omit<ClienteResponse, "id">

// Regras de validação usadas no cadastro e na alteração
export const clienteSchema = yup.object({
    nome: yup.string()
        .required("Nome é obrigatório")
        .min(5, "Nome deve ter no mínimo 5 caracteres")
        .max(20, "Nome deve ter no máximo 20 caracteres"),
    endereco: yup.string()
        .required("Endereço é obrigatório")
        .min(5, "Endereço deve ter no mínimo 5 caracteres")
        .max(50, "Endereço deve ter no máximo 50 caracteres"),
    bairro: yup.string()
        .required("Bairro é obrigatório")
        .min(5, "Bairro deve ter no mínimo 5 caracteres")
        .max(50, "Bairro deve ter no máximo 50 caracteres"),
    cidade: yup.string()
        .required("Cidade é obrigatória")
        .min(5, "Cidade deve ter no mínimo 5 caracteres")
        .max(50, "Cidade deve ter no máximo 50 caracteres"),
    telefone: yup.string()
        .required("Telefone é obrigatório")
        .max(15, "Telefone deve ter no máximo 15 caracteres"),
})
