# UEFA Ranking

Projeto final de Redes de Comunicação (Módulo 5), turma TGPSIU.

## 1. Tema, nomes e features

**Tema:** uma coleção de equipas de futebol europeias, com o nome, o país, os títulos e a posição no ranking da UEFA.

**Grupo:** Yami [apelido] e Evaldo Merik.

- **Yami:** [o que a Yami fez de facto: server, `equipas.json`, POST, DELETE, formulário...]
- **Evaldo:** [o que tu fizeste de facto: pesquisa, filtro por país, ...]

**Uso de IA** (uma linha por aluno):
- Evaldo: Usei IA para [escreve a verdade].
- Yami: Usei IA para [a Yami escreve].

## 2. Como pôr a app a correr (a partir de um clone)

```
git clone https://github.com/Yami-escola/UEFA-Ranking.git
cd UEFA-Ranking
cd backend
npm install
cd ../client
npm install
```

Depois, em dois terminais:

1. Na pasta `backend`: `node server.js` (fica em http://localhost:3000)
2. Na pasta `client`: `npm run dev` (fica em http://localhost:5173)

Abrir http://localhost:5173 no browser.

## 3. API

**Uma equipa:**

```json
{ "id": 1, "nome": "Real Madrid", "pais": "Espanha", "titulos": 15, "posicao": 1 }
```

- **GET /api/equipas**: devolve a lista de equipas. Status 200.
- **POST /api/equipas**: recebe `nome`, `pais`, `titulos` e `posicao`. Se estiver bem, guarda no `equipas.json` e devolve a equipa criada (com `id`). Status 201. Se faltar o nome ou o país, ou se os títulos forem inválidos, devolve `{ "error": "mensagem" }`. Status 400.
- **DELETE /api/equipas/:id**: apaga a equipa com esse id. Status 204 (sem body). Se não existir, devolve `{ "error": "Equipa não encontrada." }`. Status 404.

## 4. Revisão do colega

**Evaldo sobre a feature da Yami** (4 a 6 linhas: como funciona, uma coisa bem feita, uma coisa que mudava):

[escreve com as tuas palavras]

**Yami sobre a feature do Evaldo** (4 a 6 linhas):

[a Yami escreve e faz o commit]

## 5. Registo da semana

- 26/11: Yami criou o README, o `.gitignore`, o `equipas.json` e o server com `GET /api/equipas`. Evaldo organizou as pastas e fez o merge. [o que bloqueou e como resolveram]
- 27/11: Evaldo acrescentou a pesquisa, a interface e o filtro por país. Yami acrescentou o POST e o DELETE. [o que bloqueou e como resolveram]
- [dias seguintes: quem fez o quê]