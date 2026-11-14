import { useContext } from "react"
import { ThemeContext } from "../../contexts/themeContext"
import "./styles.css"

export default function BotaoTema() {

    const { theme, setState } = useContext(ThemeContext)

    function alternarTema() {
        setState((atual) => (atual === "light" ? "dark" : "light"))
    }

    return (
        <button className="botao-tema" onClick={alternarTema}>
            {theme === "light" ? "🌙 Tema escuro" : "☀️ Tema claro"}
        </button>
    )
}
