# Essências Aromatizantes - Loja Online

Este é um projeto de loja online para venda de essências aromatizantes, desenvolvido com React, Vite e TailwindCSS.

## Sumário

- [Visão Geral](#visão-geral)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Principais Tecnologias](#principais-tecnologias)
- [Configuração de Alias](#configuração-de-alias)
- [Funcionalidades](#funcionalidades)
- [Como Contribuir](#como-contribuir)

---

## Visão Geral

O projeto oferece uma experiência completa de e-commerce, incluindo autenticação de usuários, gerenciamento de produtos, carrinho de compras, painel administrativo e integração com WhatsApp para finalização de pedidos.

---

## Estrutura do Projeto

```
essencias-frontend/
├── .gitignore
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── pnpm-lock.yaml
├── vite.config.js
├── public/
│   └── favicon.ico
└── src/
    ├── App.css
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── TestApp.jsx
    ├── assets/
    │   └── react.svg
    ├── components/
    │   ├── Layout/
    │   │   ├── Footer.jsx
    │   │   ├── Header.jsx
    │   │   └── Layout.jsx
    │   └── ui/
    │       ├── accordion.jsx
    │       ├── card.jsx
    │       ├── badge.jsx
    │       ├── button.jsx
    │       ├── input.jsx
    │       ├── label.jsx
    │       ├── alert.jsx
    │       ├── breadcrumb.jsx
    │       ├── drawer.jsx
    │       ├── sheet.jsx
    │       └── ... (outros componentes UI)
    ├── contexts/
    │   ├── AuthContext.jsx
    │   └── CartContext.jsx
    ├── hooks/
    │   └── use-mobile.js
    ├── lib/
    │   ├── api.js
    │   └── utils.js
    ├── pages/
    │   ├── Cart.jsx
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── Products.jsx
    │   ├── Register.jsx
    │   └── Admin/
    │       └── AdminDashboard.jsx
    └── ...
```

---

## Instalação

1. **Pré-requisitos**

   - Node.js >= 18
   - pnpm (recomendado)

2. **Clone o repositório**

   ```sh
   git clone https://github.com/seu-usuario/essencias-frontend.git
   cd essencias-frontend
   ```

3. **Instale as dependências**

   ```sh
   pnpm install
   ```

4. **Inicie o servidor de desenvolvimento**

   ```sh
   pnpm dev
   ```

5. **Acesse no navegador:**  
   [http://localhost:5173](http://localhost:5173)

---

## Scripts Disponíveis

- `pnpm dev` — Inicia o servidor de desenvolvimento
- `pnpm build` — Gera a build de produção
- `pnpm preview` — Visualiza a build de produção localmente
- `pnpm lint` — Executa o ESLint

---

## Principais Tecnologias

- **React 19**
- **Vite** (build e dev server)
- **TailwindCSS** (estilização)
- **Radix UI** (componentes acessíveis)
- **Lucide React** (ícones)
- **React Router DOM** (rotas)
- **Axios** (requisições HTTP)
- **React Hook Form** (formulários)
- **Sonner** (notificações)
- **Zod** (validação de dados)

Veja todas as dependências em [package.json](package.json).

---

## Configuração de Alias

Os aliases para importação estão definidos em [components.json](components.json) e [vite.config.js](vite.config.js):

- `@/components` → `src/components`
- `@/lib/utils` → `src/lib/utils`
- `@/lib` → `src/lib`
- `@/hooks` → `src/hooks`
- `@/components/ui` → `src/components/ui`

---

## Funcionalidades

- **Autenticação de Usuário:** Cadastro, login, logout, persistência via localStorage.
- **Painel Administrativo:** Gerenciamento de usuários, produtos e pedidos.
- **Carrinho de Compras:** Adição, remoção, atualização de itens.
- **Finalização via WhatsApp:** Integração para envio do pedido.
- **Listagem de Produtos:** Busca, filtro, exibição de estoque.
- **Notificações:** Feedback visual para ações do usuário.
- **Responsividade:** Layout adaptado para dispositivos móveis.

---

## Como Contribuir

1. Faça um fork do projeto
2. Crie uma branch (`git checkout -b minha-feature`)
3. Commit suas alterações (`git commit -am 'Minha feature'`)
4. Faça push para a branch (`git push origin minha-feature`)
5. Abra um Pull Request

---

## Licença

Este projeto é distribuído sob a licença MIT.

---

**Dúvidas ou sugestões?**  
Entre em contato pelo email: contato@essencias.com
