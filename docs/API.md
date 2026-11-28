# API da Padaria Arpoador

Valores sempre em centavos.

## GET /saude
Retorna `{ "ok": true }`.

## GET /cardapio
Lista o cardápio. Filtro opcional: `?categoria=padaria|lanches|bebidas|doces`.

## POST /pedido/total
Corpo: `{ "itens": [{ "id": "misto-quente", "quantidade": 1 }], "cupom": "BEMVINDO10", "bairro": "Ipanema" }`.
Retorna `{ subtotal, desconto, entrega, total }`. Cupom desconta só os itens, nunca a entrega.
Sem `bairro` = retirada no balcão (entrega 0). Bairro fora da área: erro 400.
