import Container from "../../templates/container"
import axios from "axios"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Link, useNavigate, useParams } from "react-router-dom"
import type ClienteResponse from "../home/types"
import "./styles.css"
import {toastError, toastSucess} from "../../util/toast"

export default function Detalhe() {

const { id } = useParams()

const query = useQuery({
    queryKey: ['cliente', id],
    queryFn: getCliente,
    enabled: !!id,
})

async function getCliente() {
    const resposta = await axios.get<ClienteResponse>(`http://localhost:3000/clientes/${id}`)
    return resposta.data
}

const cliente = query.data

const navigate = useNavigate()
const queryClient = useQueryClient()

const mutation = useMutation({
    mutationFn: async () => {
        await axios.delete(`http://localhost:3000/clientes/${id}`)
    },
    onSuccess: () => {
        toastSucess("Cliente excluído com sucesso!")
        queryClient.invalidateQueries({ queryKey: ['clientes'] })
        navigate("/")
    },
    onError: () => {
        toastError("Erro ao excluir o cliente.")
    },
})

function removerCliente() {
    const confirmou = window.confirm(`Deseja realmente excluir o cliente "${cliente?.nome}"?`)
    if (confirmou) {
        mutation.mutate()
    }
}

return (
    <Container>
    <h1>Detalhes do Cliente</h1>

    {query.isLoading && <p>Carregando...</p>}

    {query.isError && <p>Cliente não encontrado.</p>}

    {cliente && (
        <dl className="detalhe-cliente">
            {Object.entries(cliente).map(([campo, valor]) => (
                <div key={campo}>
                    <dt>{campo}</dt>
                    <dd>{String(valor)}</dd>
                </div>
            ))}
        </dl>
    )}

    <div className="acoes-detalhe">
        {cliente && (
            <button className="botao-editar" onClick={() => navigate(`/altera/${id}`)}>
                Editar Cliente
            </button>
        )}
        {cliente && (
            <button
                className="botao-excluir"
                onClick={removerCliente}
                disabled={mutation.isPending}
            >
                {mutation.isPending ? "Excluindo..." : "Excluir Cliente"}
            </button>
        )}
        <Link to="/" className="botao-voltar">Voltar</Link>
    </div>
    </Container>
)}
