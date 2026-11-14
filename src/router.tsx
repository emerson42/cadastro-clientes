import { BrowserRouter, Routes, Route } from "react-router"
import Home from "./pages/home"
import Cadastro from "./pages/cadastro"
import Detalhe from "./pages/detalhe"
import Altera from "./pages/altera"
import {ToastContainer} from "react-toastify"

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import ThemeProvider from "./contexts/themeProvider"


const queryClient = new QueryClient()

export default function Router() {
  return (
    <ThemeProvider>
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cadastro" element={<Cadastro />} />
            <Route path="/detalhe/:id" element={<Detalhe />} />
            <Route path="/altera/:id" element={<Altera />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer position="top-left" hideProgressBar/>
    </QueryClientProvider>
    </ThemeProvider>
  )
}