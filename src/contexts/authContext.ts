import { createContext } from "react"

interface AuthProps {
    token: string | null,
    autenticado: boolean,
    login: (token: string) => void,
    logout: () => void,
}

export const AuthContext = createContext<AuthProps>({
    token: null,
    autenticado: false,
    login: () => {},
    logout: () => {},
})
