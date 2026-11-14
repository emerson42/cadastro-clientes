import Container from "../../templates/container"
import axios from "axios"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Link, useNavigate } from "react-router-dom"
import type ClienteResponse from "../home/types"
import { toastError, toastSucess } from "../../util/toast"
import "./styles.css"
import { clienteSchema, type ClienteForm } from "./schema"

export default function Cadastro() {

const navigate = useNavigate()
const queryClient = useQueryClient()

const { register, handleSubmit, formState: { errors } } = useForm<ClienteForm>({
    resolver: yupResolver(clienteSchema),
})

const mutation = useMutation({
    mutationFn: async (cliente: ClienteForm) => {
        const resposta = await axios.post<ClienteResponse>("http://localhost:3000/clientes", cliente)
        return resposta.data
    },
    onSuccess: () => {
        toastSucess("Cliente cadastrado com sucesso!")
        // Atualiza a listagem da home e volta para ela
        queryClient.invalidateQueries({ queryKey: ['clientes'] })
        navigate("/")
    },
    onError: () => {
        toastError("Erro ao cadastrar o cliente.")
    },
})

function incluirCliente(dados: ClienteForm) {
    mutation.mutate(dados)
}

return (
    <Container>
    <h1>Cadastro de Clientes</h1>

    <form className="form-cadastro" onSubmit={handleSubmit(incluirCliente)}>
        <div className="campo">
            <label htmlFor="nome">Nome</label>
            <input id="nome" {...register("nome")} />
            {errors.nome && <span className="erro">{errors.nome.message}</span>}
        </div>

        <div className="campo">
            <label htmlFor="endereco">Endereço</label>
            <input id="endereco" {...register("endereco")} />
            {errors.endereco && <span className="erro">{errors.endereco.message}</span>}
        </div>

        <div className="campo">
            <label htmlFor="bairro">Bairro</label>
            <input id="bairro" {...register("bairro")} />
            {errors.bairro && <span className="erro">{errors.bairro.message}</span>}
        </div>

        <div className="campo">
            <label htmlFor="cidade">Cidade</label>
            <input id="cidade" {...register("cidade")} />
            {errors.cidade && <span className="erro">{errors.cidade.message}</span>}
        </div>

        <div className="campo">
            <label htmlFor="telefone">Telefone</label>
            <input id="telefone" {...register("telefone")} placeholder="(27) 99999-9999" />
            {errors.telefone && <span className="erro">{errors.telefone.message}</span>}
        </div>

        <div className="acoes-cadastro">
            <button type="submit" className="botao-salvar" disabled={mutation.isPending}>
                {mutation.isPending ? "Salvando..." : "Salvar"}
            </button>
            <Link to="/" className="botao-voltar">Voltar</Link>
        </div>
    </form>
    </Container>
)}
