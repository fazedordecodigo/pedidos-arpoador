import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarServidor } from '../src/server.js';

test('GET /cardapio e POST /pedido/total respondem', async () => {
  const srv = criarServidor().listen(0);
  const base = `http://localhost:${srv.address().port}`;
  try {
    const cardapio = await (await fetch(`${base}/cardapio?categoria=bebidas`)).json();
    assert.equal(cardapio.length, 2);
    const total = await (await fetch(`${base}/pedido/total`, {
      method: 'POST',
      body: JSON.stringify({ itens: [{ id: 'bolo-cenoura', quantidade: 1 }], bairro: 'Leblon' })
    })).json();
    assert.equal(total.total, 1600);
  } finally {
    srv.close();
  }
});
