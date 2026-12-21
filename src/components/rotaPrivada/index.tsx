import { useContext, type ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { AuthContext } from "../../contexts/authContext"

interface RotaPrivadaProps {
    children: ReactNode
}

// Só mostra a página se o usuário estiver logado; senão, manda para o login
export default function RotaPrivada({ children }: RotaPrivadaProps) {

    const { autenticado } = useContext(AuthContext)

    if (!autenticado) {
        return <Navigate to="/login" replace />
    }

    return children
}
