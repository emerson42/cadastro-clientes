import axios from "axios"

// Endereço da API em um único lugar
export const API_URL = "http://localhost:8080"

// Chave onde o token fica salvo no navegador
export const TOKEN_KEY = "token"

const api = axios.create({
    baseURL: API_URL,
})

// Envia o token em todas as requisições
api.interceptors.request.use((config) => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Se o token expirar ou for inválido (401), volta para o login
api.interceptors.response.use(
    (resposta) => resposta,
    (erro) => {
        const ehLogin = erro.config?.url?.includes("/auth/login")
        if (erro.response?.status === 401 && !ehLogin) {
            localStorage.removeItem(TOKEN_KEY)
            window.location.assign("/login")
        }
        return Promise.reject(erro)
    },
)

export default api
