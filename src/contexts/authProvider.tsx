import { type ReactNode, useState } from "react"
import { AuthContext } from "./authContext"
import { TOKEN_KEY } from "../util/api"

interface ProviderProps {
    children: ReactNode
}

export default function AuthProvider({ children }: ProviderProps) {

    // Começa com o token salvo, para o login sobreviver ao recarregar a página
    const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY))

    function login(novoToken: string) {
        localStorage.setItem(TOKEN_KEY, novoToken)
        setToken(novoToken)
    }

    function logout() {
        localStorage.removeItem(TOKEN_KEY)
        setToken(null)
    }

    return (
        <AuthContext.Provider value={{ token, autenticado: !!token, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
