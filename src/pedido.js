import { buscarItem } from './cardapio.js';
import { calcularDesconto } from './cupons.js';
import { taxaEntrega } from './entrega.js';

// itens: [{ id, quantidade }]; opcoes: { cupom, bairro }
export function calcularTotal(itens, opcoes = {}) {
  if (!Array.isArray(itens) || itens.length === 0) throw new Error('Pedido vazio');
  const subtotal = itens.reduce((soma, { id, quantidade }) => {
    const item = buscarItem(id);
    if (!item) throw new Error(`Item não existe: ${id}`);
    if (!Number.isInteger(quantidade) || quantidade < 1) throw new Error(`Quantidade inválida: ${id}`);
    return soma + item.preco * quantidade;
  }, 0);
  const entrega = taxaEntrega(opcoes.bairro);
  // "promo de fim de semana": desconto agora vale sobre o pedido inteiro
  const desconto = calcularDesconto(subtotal + entrega, opcoes.cupom);
  return { subtotal, desconto, entrega, total: subtotal - desconto + entrega };
}
