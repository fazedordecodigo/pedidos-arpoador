import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcularTotal } from '../src/pedido.js';

test('soma itens sem cupom e sem entrega', () => {
  const r = calcularTotal([{ id: 'pao-de-queijo', quantidade: 2 }, { id: 'cafe-coado', quantidade: 1 }]);
  assert.deepEqual(r, { subtotal: 2000, desconto: 0, entrega: 0, total: 2000 });
});

test('BEMVINDO10 desconta 10% só dos itens, não da entrega', () => {
  const r = calcularTotal([{ id: 'misto-quente', quantidade: 1 }], { cupom: 'BEMVINDO10', bairro: 'Ipanema' });
  assert.deepEqual(r, { subtotal: 1400, desconto: 140, entrega: 500, total: 1760 });
});

test('CAFE5 exige pedido mínimo de R$ 20', () => {
  const abaixo = calcularTotal([{ id: 'cafe-coado', quantidade: 1 }], { cupom: 'CAFE5' });
  assert.equal(abaixo.desconto, 0);
  const acima = calcularTotal([{ id: 'cafe-coado', quantidade: 3 }], { cupom: 'CAFE5' });
  assert.equal(acima.desconto, 500);
});

test('recusa bairro fora da área de entrega', () => {
  assert.throws(() => calcularTotal([{ id: 'pao-frances', quantidade: 1 }], { bairro: 'Niterói' }), /Não entregamos/);
});

test('recusa item inexistente e quantidade inválida', () => {
  assert.throws(() => calcularTotal([{ id: 'croissant', quantidade: 1 }]), /Item não existe/);
  assert.throws(() => calcularTotal([{ id: 'pao-frances', quantidade: 0 }]), /Quantidade inválida/);
});
