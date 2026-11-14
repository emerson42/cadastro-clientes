import Container from "../../templates/container"
import axios from "axios"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Link, useNavigate, useParams } from "react-router-dom"
import type ClienteResponse from "../home/types"
import { toastError, toastSucess } from "../../util/toast"
import { clienteSchema, type ClienteForm } from "../cadastro/schema"
import "../altera/styles.css"


export default function Altera() {


const { id } = useParams()
const navigate = useNavigate()
const queryClient = useQueryClient()

const query = useQuery({
    queryKey: ['cliente', id],
    queryFn: async () => {
        const resposta = await axios.get<ClienteResponse>(`http://localhost:3000/clientes/${id}`)
        return resposta.data
    },
    enabled: !!id,
})

const valoresIniciais: ClienteForm | undefined = query.data && {
    nome: query.data.nome,
    endereco: query.data.endereco,
    bairro: query.data.bairro,
    cidade: query.data.cidade,
    telefone: query.data.telefone,
}

const { register, handleSubmit, formState: { errors } } = useForm<ClienteForm>({
    resolver: yupResolver(clienteSchema),
    values: valoresIniciais,
})

const mutation = useMutation({
    mutationFn: async (cliente: ClienteForm) => {
        const resposta = await axios.put<ClienteResponse>(`http://localhost:3000/clientes/${id}`, cliente)
        return resposta.data
    },
    onSuccess: () => {
        toastSucess("Cliente alterado com sucesso!")
        queryClient.invalidateQueries({ queryKey: ['clientes'] })
        queryClient.invalidateQueries({ queryKey: ['cliente', id] })
        navigate(`/detalhe/${id}`)
    },
    onError: () => {
        toastError("Erro ao alterar o cliente.")
    },
})

function alterarCliente(dados: ClienteForm) {
    mutation.mutate(dados)
}

return (
    <Container>
    <h1>Alterar Cliente</h1>

    {query.isLoading && <p>Carregando...</p>}

    {query.isError && <p>Cliente não encontrado.</p>}

    {query.data && (
        <form className="form-cadastro" onSubmit={handleSubmit(alterarCliente)}>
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
                <Link to={`/detalhe/${id}`} className="botao-voltar">Voltar</Link>
            </div>
        </form>
    )}
    </Container>
)}
