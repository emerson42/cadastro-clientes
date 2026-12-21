import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./pages/home"
import Cadastro from "./pages/cadastro"
import Detalhe from "./pages/detalhe"
import Altera from "./pages/altera"
import Login from "./pages/login"
import RotaPrivada from "./components/rotaPrivada"
import {ToastContainer} from "react-toastify"

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import ThemeProvider from "./contexts/themeProvider"
import AuthProvider from "./contexts/authProvider"


const queryClient = new QueryClient()

export default function Router() {
  return (
    <ThemeProvider>
    <AuthProvider>
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<RotaPrivada><Home /></RotaPrivada>} />
            <Route path="/cadastro" element={<RotaPrivada><Cadastro /></RotaPrivada>} />
            <Route path="/detalhe/:id" element={<RotaPrivada><Detalhe /></RotaPrivada>} />
            <Route path="/altera/:id" element={<RotaPrivada><Altera /></RotaPrivada>} />
          </Routes>
        </BrowserRouter>
        <ToastContainer position="top-left" hideProgressBar/>
    </QueryClientProvider>
    </AuthProvider>
    </ThemeProvider>
  )
}
