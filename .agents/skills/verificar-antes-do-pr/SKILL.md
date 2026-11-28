---
name: verificar-antes-do-pr
description: Rodar a verificação completa da Padaria Arpoador antes de abrir ou atualizar qualquer PR.
---
## Verificar
1. Rode `npm run verify` (testes, desempenho do cardápio e documentação).
2. Se algum passo falhar, corrija e rode de novo. Não abra PR com verificação vermelha.
3. No PR, cole a saída do `npm run verify` e diga qual critério cada mudança atende.

## Regras da casa
- Preços sempre em centavos (inteiros). Nunca use float pra dinheiro.
- Cupom desconta só os itens, nunca a taxa de entrega.
- Mudou rota em src/server.js? Atualize docs/API.md no mesmo PR.
- Mudança em preço, cupom ou taxa de entrega precisa de aprovação humana antes do merge.
