# Cadastro de Clientes — Frontend

Aplicação web em **React** para cadastrar, listar, consultar, alterar e excluir clientes, com login e rotas protegidas. Ela consome a API em Spring Boot: [cadastro-clientes-api](https://github.com/emerson42/cadastro-clientes-api).

## Visão geral

O objetivo do projeto é construir uma aplicação full stack em que este frontend React se comunica com uma API Spring Boot por chamadas REST. O usuário faz login, recebe um token JWT e, com ele, gerencia o cadastro de clientes.

O frontend começou consumindo uma API fake (json-server, pasta `mock/`) e depois foi integrado à API própria em Spring Boot.

## Tecnologias

- React 19 + TypeScript
- Vite
- React Router
- TanStack Query (React Query)
- Axios (com interceptors para o token JWT)
- React Hook Form + Yup (validação de formulários)
- AG Grid (listagem com paginação, ordenação e filtros)
- React Toastify (notificações)
- Docker + Nginx

## Mockup

O mockup abaixo orientou o desenvolvimento das telas:

![Mockup das telas](docs/mockup.png)

## Funcionalidades

- **Login** com usuário e senha. O token JWT fica salvo no navegador e é enviado em todas as chamadas à API.
- **Rotas protegidas:** sem login, o usuário é redirecionado para `/login`.
- **Logout seguro:** o botão **Sair** apaga o token do navegador e volta para o login. Se o token expirar ou for inválido (resposta 401), isso acontece automaticamente.
- **Listagem** de clientes em grid, com paginação, ordenação, filtros e total de clientes.
- **Cadastro** e **alteração** de clientes, com validação dos campos.
- **Detalhes** do cliente, com opção de editar ou excluir (com confirmação).
- **Tratamento de erros:** mensagens de sucesso e de erro em toasts, e aviso de "Cliente não encontrado".
- **Tema claro e escuro.**

## Telas

| Rota | Tela |
|---|---|
| `/login` | Login |
| `/` | Listagem de clientes |
| `/cadastro` | Cadastro de cliente |
| `/detalhe/:id` | Detalhes do cliente |
| `/altera/:id` | Alteração do cliente |

## Estrutura do projeto

```
src
├── components   # BotaoTema e RotaPrivada
├── contexts     # Contextos de tema e de autenticação (login/logout)
├── pages        # home, login, cadastro, detalhe, altera
├── templates    # Container (layout com cabeçalho e rodapé)
└── util         # api.ts (Axios + token + tratamento do 401) e toast.ts
docs
└── mockup.png   # Mockup das telas
```

## Como executar localmente

### Com Docker (frontend + API juntos)

Clone os dois repositórios **lado a lado** na mesma pasta e suba pelo `docker-compose.yml` que fica no projeto da API:

```bash
git clone https://github.com/emerson42/cadastro-clientes-api.git
git clone https://github.com/emerson42/cadastro-clientes.git
cd cadastro-clientes-api
docker compose up --build
```

Acesse http://localhost:5173.

### Sem Docker

Pré-requisitos: Node.js 22 e a API rodando em http://localhost:8080 (veja o README da API).

```bash
npm install
npm run dev
```

Acesse http://localhost:5173.

## Acesso

| Usuário | Senha |
|---|---|
| `user` | `user123` |

## Scripts

| Comando | Função |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Checa os tipos (TypeScript) e gera o build de produção na pasta `dist` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Executa o ESLint |
| `npm run api` | Sobe a API fake (json-server) usada no início do projeto |

## Configuração

O endereço da API fica em `src/util/api.ts`, na constante `API_URL`. Ele vem da variável de ambiente `VITE_API_URL`, lida no momento do build. Sem ela, o padrão é `http://localhost:8080`. Todas as chamadas passam pela instância do Axios desse arquivo.

Para apontar para outra API localmente, crie um arquivo `.env.local` com, por exemplo:

```
VITE_API_URL=https://cadastro-clientes-api-production-9c526198.up.railway.app
```

## Docker

O `Dockerfile` usa duas etapas: o Node gera o build e o **Nginx** serve os arquivos estáticos. O `nginx.conf` redireciona todas as rotas para o `index.html`, para que as rotas do React Router (como `/detalhe/1`) funcionem ao recarregar a página.

## Deploy no Railway

A aplicação está publicada no [Railway](https://railway.com):

| Serviço | URL pública |
|---|---|
| Frontend | https://cadastro-clientes-production-d9fb1db0.up.railway.app |
| API | https://cadastro-clientes-api-production-9c526198.up.railway.app |

O frontend é um serviço do Railway criado a partir deste repositório. O Railway usa o `Dockerfile` (build com Node e Nginx servindo os arquivos). No serviço, configure as variáveis:

| Variável | Valor |
|---|---|
| `VITE_API_URL` | a URL da API no Railway (sem `/` no final) |
| `PORT` | `80` (porta do Nginx) |

O passo a passo completo, incluindo o serviço da API, está no README da [API](https://github.com/emerson42/cadastro-clientes-api#deploy-no-railway).

## Testes

- **Checagem estática:** `npm run build` (TypeScript sem erros) e `npm run lint` (ESLint sem avisos).
- **Testes manuais pela interface**, com a API rodando:

| Cenário | Resultado esperado |
|---|---|
| Acessar `/` sem login | Redireciona para `/login` |
| Login com senha errada | Mensagem de erro |
| Login com `user`/`user123` | Abre a listagem |
| Cadastrar cliente com campos inválidos | Mensagens de validação em cada campo |
| Cadastrar cliente válido | Toast de sucesso e cliente na listagem |
| Abrir detalhes, editar e salvar | Dados alterados no detalhe e na listagem |
| Excluir cliente (confirmando) | Toast de sucesso e cliente some da listagem |
| Acessar `/detalhe/999` | "Cliente não encontrado" |
| Clicar em **Sair** | Volta para o login, e as rotas ficam bloqueadas |

- **Testes automatizados da API:** os 12 testes de integração do backend cobrem login, proteção das rotas, CRUD e validações (veja o README da API).

## Principais desafios

- **Trocar a API fake pela API real.** No json-server o `id` era texto e a porta era 3000. Na API Spring Boot o `id` é numérico e a porta é 8080. Centralizar o endereço em `api.ts` simplificou a troca.
- **Erros de CORS.** As requisições do navegador para outra porta exigem que a API libere a origem do frontend, inclusive no *preflight* (OPTIONS) do PUT e do DELETE.
- **Enviar o token em todas as chamadas.** Resolvido com um interceptor do Axios, que também trata o 401 fazendo logout automático.
- **Rotas do React Router no Nginx.** Sem o `try_files` no `nginx.conf`, recarregar uma página como `/detalhe/1` dava 404 no container.

## Uso de Inteligência Artificial

Conforme permitido no enunciado, este projeto usou o assistente de IA **Claude (Anthropic)** como apoio nas seguintes atividades:

- Revisão do código do frontend, com sugestões de organização e boas práticas.
- Diagnóstico de problemas de integração com a API (CORS, endereço e porta da API).
- Criação do `Dockerfile`, do `nginx.conf` e do `.dockerignore`, e ajuste do `api.ts` para ler o endereço da API da variável `VITE_API_URL` (preparação para o deploy no Railway).
- Criação do mockup das telas (`docs/mockup.png`).
- Elaboração desta documentação.

Todo o conteúdo gerado com apoio da IA foi revisado e testado pelo aluno.

## Autor

Emerson Nascimento Silva
