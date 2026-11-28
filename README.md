# API de Fórmula 1

API de equipes, pilotos e carros de Fórmula 1, feita com Node.js, TypeScript e Fastify durante os estudos na DIO. Os dados ficam em memória, no próprio código.

## Como rodar

```bash
cd node-f1
npm install
npm run start:dev
```

O servidor responde em `http://localhost:3333`.

## Rotas

| Rota | O que retorna |
|---|---|
| `GET /teams` | Equipes |
| `GET /drivers` | Pilotos. Filtros: `name`, `team`, `teamId`, `car` |
| `GET /drivers/:id` | Um piloto |
| `GET /cars` | Carros |
| `GET /cars/:id` | Um carro |
| `GET /full` | Pilotos com a equipe e o carro |
