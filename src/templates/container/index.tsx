import { useContext, type ReactNode } from "react"
import { ThemeContext } from "../../contexts/themeContext"
import BotaoTema from "../../components/botaoTema"
import "./styles.css"

interface ContainerProps {
    children?: ReactNode
}

export default function Container({ children }: ContainerProps) {

    const { theme } = useContext(ThemeContext)

    return (
        <div className={`container tema-${theme}`}>
            <header className="container-header">
                <h1>CADASTRO DE CLIENTES</h1>

                <nav>
                    <ul>
                        <li>
                            <BotaoTema />
                        </li>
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
