# Checkpoint #4 - Aplicativo de Anotações Next.js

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
- Componentes que utilizam `useState` ou `useEffect` são marcados com `\"use client\"` no topo do arquivo.


