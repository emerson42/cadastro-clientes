import Container from "../../templates/container"
import api from "../../util/api"
import { useContext } from "react"
import { useQuery } from "@tanstack/react-query"
import type ClienteResponse from "./types"
import { Link, useNavigate } from "react-router-dom"
import { ThemeContext } from "../../contexts/themeContext"
import "./styles.css"
import { AgGridReact } from "ag-grid-react"
import {
    AllCommunityModule,
    ModuleRegistry,
    colorSchemeDarkBlue,
    colorSchemeLight,
    themeQuartz,
    type ColDef,
} from "ag-grid-community"

// Registra os recursos gratuitos do AG Grid (obrigatório a partir da versão 33)
ModuleRegistry.registerModules([AllCommunityModule])

// Temas do AG Grid (claro e escuro), escolhidos conforme o ThemeContext
const temaGridClaro = themeQuartz.withPart(colorSchemeLight)
const temaGridEscuro = themeQuartz.withPart(colorSchemeDarkBlue)

export default function Home() {

const query = useQuery({ queryKey: ['clientes'], queryFn: getClientes })
const navigate = useNavigate()
const { theme } = useContext(ThemeContext)

async function getClientes() {
   return await api.get<ClienteResponse[]>("/clientes")
}

const clientes = query.data?.data ?? []

// Colunas geradas a partir das chaves do primeiro registro, sem o id
const columnDefs: ColDef<ClienteResponse>[] = (clientes.length > 0 ? Object.keys(clientes[0]) : [])
    .filter((coluna) => coluna !== "id")
    .map((coluna) => ({
        field: coluna as keyof ClienteResponse,
        headerName: coluna.charAt(0).toUpperCase() + coluna.slice(1),
    }))

// Configuração aplicada a todas as colunas
const defaultColDef: ColDef<ClienteResponse> = {
    flex: 1,
    minWidth: 120,
    sortable: true,
    filter: true,
}

return (
    <Container>
    <div className="titulo-home">
        <h1>Listagem de Clientes</h1>
        <Link to="/cadastro" className="link-novo-cliente">+ Novo Cliente</Link>
    </div>

    <div className="grid-clientes">
        <AgGridReact<ClienteResponse>
            pagination={true}
            paginationPageSize={8}
            paginationPageSizeSelector={false}
            theme={theme === "dark" ? temaGridEscuro : temaGridClaro}
            rowData={clientes}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            domLayout="autoHeight"
            loading={query.isLoading}
            getRowId={(params) => String(params.data.id)}
            onRowClicked={(evento) => evento.data && navigate(`/detalhe/${evento.data.id}`)}
            rowClass="linha-clicavel"
        />
    </div>

    <div className="total-clientes">
        <span className="total-rotulo">Total de Clientes</span>
        <span className="total-valor">{clientes.length}</span>
    </div>
    </Container>
)}
