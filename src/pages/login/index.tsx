import Container from "../../templates/container"
import { useContext } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { useMutation } from "@tanstack/react-query"
import { Navigate, useNavigate } from "react-router-dom"
import { isAxiosError } from "axios"
import api from "../../util/api"
import { AuthContext } from "../../contexts/authContext"
import { toastError, toastSucess } from "../../util/toast"
import "../cadastro/styles.css"
import "./styles.css"

interface LoginForm {
    username: string,
    password: string,
}

// Mesmas regras de tamanho que a API valida
const loginSchema = yup.object({
    username: yup.string()
        .required("Usuário é obrigatório")
        .min(3, "Usuário deve ter no mínimo 3 caracteres")
        .max(50, "Usuário deve ter no máximo 50 caracteres"),
    password: yup.string()
        .required("Senha é obrigatória")
        .min(6, "Senha deve ter no mínimo 6 caracteres")
        .max(100, "Senha deve ter no máximo 100 caracteres"),
})

// Resposta da API no login
interface LoginResponse {
    token: string,
}

export default function Login() {

const navigate = useNavigate()
const { autenticado, login } = useContext(AuthContext)

const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: yupResolver(loginSchema),
})

const mutation = useMutation({
    mutationFn: async (dados: LoginForm) => {
        const resposta = await api.post<LoginResponse>("/auth/login", dados)
        return resposta.data
    },
    onSuccess: ({ token }) => {
        if (!token) {
            toastError("A API não retornou um token.")
            return
        }
        login(token)
        toastSucess("Login realizado com sucesso!")
        navigate("/")
    },
    onError: (erro) => {
        // Mostra a mensagem da API quando houver (ex.: "Usuário e/ou senha inválidos")
        const mensagem = isAxiosError(erro) ? erro.response?.data?.erro : undefined
        toastError(mensagem ?? "Erro ao fazer login.")
    },
})

function entrar(dados: LoginForm) {
    mutation.mutate(dados)
}

// Quem já está logado não precisa ver a tela de login
if (autenticado) {
    return <Navigate to="/" replace />
}

return (
    <Container>
    <div className="login-caixa">
        <h1>Entrar</h1>

        <form className="form-cadastro" onSubmit={handleSubmit(entrar)}>
            <div className="campo">
                <label htmlFor="username">Usuário</label>
                <input id="username" autoComplete="username" {...register("username")} />
                {errors.username && <span className="erro">{errors.username.message}</span>}
            </div>

            <div className="campo">
                <label htmlFor="password">Senha</label>
                <input id="password" type="password" autoComplete="current-password" {...register("password")} />
                {errors.password && <span className="erro">{errors.password.message}</span>}
            </div>

            <button type="submit" className="botao-salvar" disabled={mutation.isPending}>
                {mutation.isPending ? "Entrando..." : "Entrar"}
            </button>
        </form>
    </div>
    </Container>
)}
