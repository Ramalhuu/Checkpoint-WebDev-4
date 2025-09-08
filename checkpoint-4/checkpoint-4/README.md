This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# Checkpoint #4 - Next.js Notes App

Este projeto é uma aplicação Next.js simples para gerenciamento de anotações, desenvolvida como parte do Checkpoint #4.

## Funcionalidades

- Criar novas anotações com título e conteúdo.
- Visualizar uma lista de todas as anotações.
- Ver detalhes de uma anotação específica.
- Excluir anotações.
- Buscar anotações por título ou conteúdo.
- Dados armazenados apenas na memória (sessionStorage).

## Estrutura do Projeto

- `/app/page.js`: Página principal com formulário de criação e lista de anotações.
- `/app/notes/[id]/page.js`: Página de detalhes para anotações individuais.
- `/app/layout.js`: Layout raiz da aplicação.
- `/components/`: Contém os componentes React reutilizáveis (Header, NotesForm, NotesList, NoteItem, SearchBar).
- `/public/assets/`: Diretório para imagens (inclui `assets/imagem-padrao.jpg`).
- `participantes.md`: Arquivo com os nomes dos integrantes do grupo.

## Como Rodar o Projeto

1.  Clone este repositório:
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd checkpoint-4
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```
4.  Abra seu navegador e acesse `http://localhost:3000`.

## Observações

- Este projeto utiliza `sessionStorage` para persistir os dados das anotações no navegador. Os dados não são armazenados permanentemente.
- Componentes que utilizam `useState` ou `useEffect` são marcados com `\'use client\'` no topo do arquivo.


