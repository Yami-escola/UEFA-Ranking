# UEFA Ranking

Projeto final de Redes de Comunicação (Módulo 5), turma TGPSIU.

App com um server Express e um client React para consultar e gerir equipas de futebol europeias.

## 1. Tema, nomes e features

**Tema:** equipas de futebol europeias (nome, país, títulos e posição no ranking da UEFA).

**Grupo:** Yami Malonda e Evaldo Merik.

| Feature | O que faz | Quem fez (commits) |
|---|---|---|
| A: Acrescentar | Formulário e `POST` | Yami. Evaldo corrigiu a validação dos títulos |
| B: Explorar e apagar | Pesquisa, filtro por país e `DELETE` | Yami (versão final). Evaldo fez a primeira versão da pesquisa e do filtro |
| C: Estatísticas e ordenação | Total, equipas por país, média de títulos e ordenação | Evaldo |

## 2. Como pôr a app a correr

```
git clone https://github.com/Yami-escola/UEFA-Ranking.git
cd UEFA-Ranking
```

Terminal 1 (server, em http://localhost:3000):

```
cd backend
npm install
node server.js
```

Terminal 2 (client, em http://localhost:5173):

```
cd client
npm install
npm run dev
```

Abrir http://localhost:5173 no browser.

## 3. API

Uma equipa:

```json
{ "id": 1, "nome": "Real Madrid", "pais": "Espanha", "titulos": 15, "posicao": 1 }
```

| Rota | Recebe | Responde |
|---|---|---|
| `GET /api/equipas` | nada | `200` e a lista de equipas |
| `GET /api/equipas/estatisticas` | nada | `200` e as estatísticas |
| `POST /api/equipas` | `nome`, `pais`, `titulos`, `posicao` | `201` e a equipa criada, ou `400` e `{ "error": "..." }` se faltar o nome ou o país, ou se os títulos forem inválidos |
| `DELETE /api/equipas/:id` | o `id` no endereço | `204` sem body, ou `404` e `{ "error": "Equipa não encontrada." }` |

Exemplo das estatísticas:

```json
{
  "total": 5,
  "porPais": { "Espanha": 2, "Itália": 1, "Alemanha": 1, "Inglaterra": 1 },
  "mediaTitulos": 7.8
}
```

## 4. Revisão do colega

**Evaldo sobre a feature da Yami:**

A Yami ajudou bastante no desenvolvimento do projeto. Gostei da forma como organizou o código e de como as funcionalidades ficaram integradas. O trabalho ficou bem organizado e a aplicação é fácil de utilizar. Como melhoria, podíamos ter acrescentado mais algumas opções à aplicação.

**Yami sobre a feature do Evaldo:**

O Evaldo participou no desenvolvimento das funcionalidades e ajudou a resolver vários problemas que apareceram durante o projeto. Gostei da organização do código e da comunicação entre o frontend e o backend. Como melhoria, podia estilizar um puco mais

## 5. Registo da semana

| Dia | Quem fez o quê | O que bloqueou e como resolvemos |
|---|---|---|
| 26/11 | Yami: README, `.gitignore`, dependências, `equipas.json` e `GET`. Evaldo: criou o client e fez o merge. | Os ficheiros do server estavam na pasta principal. Foram movidos para `backend`. |
| 27/11 | Evaldo: primeira versão da pesquisa, do filtro por país e da interface. Yami: `POST`, formulário, `DELETE`, pesquisa e filtro. | Havia uma pasta a mais, que foi eliminada. Fizemos duas versões do `App.jsx` e no merge ficou a da Yami. |
| 03/12 | Evaldo: README, estados de erro, estatísticas, ordenação, cores e validação dos títulos. | As estatísticas não carregavam com o server desligado. O nome `Index.css` não batia certo com o import e foi mudado para `index.css`. |