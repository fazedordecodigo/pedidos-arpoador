# Padaria Arpoador · API de pedidos (projeto de exemplo)

Projeto fictício e pequeno, feito pro workshop **De Objetivos a Resultados com Devin Bots** (Devin Meetup Rio, 28/11/2026).
Node 20+ e zero dependências.

```bash
npm test            # testes
npm run perf        # p95 do GET /cardapio abaixo de 1000 ms
npm run docs:check  # toda rota documentada em docs/API.md
npm run verify      # os mesmos três comandos do CI, executados em sequência
npm start           # http://localhost:3000
```

## Resultados que os Bots vão manter
1. `main` sempre verde: `npm run verify` passa em todo commit da main.
2. Cardápio rápido: p95 do `GET /cardapio` abaixo de 1 segundo.
3. Documentação fiel: toda rota do código está em `docs/API.md`.

## Branches da demo
- `demo/regressao-cupom`: quebra a regra do cupom (desconta também a entrega). O teste falha.
- `demo/cardapio-lento`: deixa o cardápio lento. O `npm run perf` falha.
- `demo/rota-sem-doc`: adiciona rota nova sem documentar. O `npm run docs:check` falha.
- `demo/correcao-cupom`: a correção pronta da regressão do cupom (plano B da demo).
