import { useContext, type ReactNode } from "react"
import { ThemeContext } from "../../contexts/themeContext"
import { AuthContext } from "../../contexts/authContext"
import { useNavigate } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"
import BotaoTema from "../../components/botaoTema"
import "./styles.css"

interface ContainerProps {
    children?: ReactNode
}

export default function Container({ children }: ContainerProps) {

    const { theme } = useContext(ThemeContext)
    const { autenticado, logout } = useContext(AuthContext)
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    function sair() {
        logout()
        // Limpa os dados em cache para o próximo usuário não ver dados antigos
        queryClient.clear()
        navigate("/login")
    }

    return (
        <div className={`container tema-${theme}`}>
            <header className="container-header">
                <h1>CADASTRO DE CLIENTES</h1>

                <nav>
                    <ul>
                        <li>
                            <BotaoTema />
                        </li>
                        {autenticado && (
                            <li>
                                <button className="botao-sair" onClick={sair}>Sair</button>
                            </li>
                        )}
                    </ul>
                </nav>
            </header>

            <main className="container-conteudo">
                {children}
            </main>

            <footer className="container-footer">
                <h3>Todos os direitos reservados</h3>
            </footer>
        </div>
    )
}
