import Container from "../../templates/container"
import axios from "axios"
import { useQuery } from "@tanstack/react-query"
import type ClienteResponse from "./types"
import { Link, useNavigate } from "react-router-dom"
import "./styles.css"

export default function Home() {

const query = useQuery({ queryKey: ['clientes'], queryFn: getClientes })
const navigate = useNavigate()

async function getClientes() {
   return await axios.get<ClienteResponse[]>("http://localhost:3000/clientes")

}

const clientes = query.data?.data ?? []
// Cabeçalhos gerados a partir das chaves do primeiro registro, sem o id
const colunas = (clientes.length > 0 ? Object.keys(clientes[0]) : [])
    .filter((coluna) => coluna !== "id") as (keyof ClienteResponse)[]

return (
    <Container>
    <div className="titulo-home">
        <h1>Listagem de Clientes</h1>
        <Link to="/cadastro" className="link-novo-cliente">+ Novo Cliente</Link>
    </div>
    <div className="grid-clientes">
        {clientes.length > 0 && (
            <table>
                <thead>
                    <tr>
                        {colunas.map((coluna) => (
                            <th key={coluna}>{coluna}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {clientes.map((cli) => (
                        <tr key={cli.id} onClick={() => navigate(`/detalhe/${cli.id}`)}>
                            {colunas.map((coluna) => (
                                <td key={coluna}>{String(cli[coluna])}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
    <div className="total-clientes">
        <span className="total-rotulo">Total de Clientes</span>
        <span className="total-valor">{clientes.length}</span>
    </div>
    </Container>
)}