// Cardápio da Padaria Arpoador (fictícia). Preços em centavos.
export const CARDAPIO = [
  { id: 'pao-frances', nome: 'Pão francês (unidade)', preco: 100, categoria: 'padaria' },
  { id: 'pao-de-queijo', nome: 'Pão de queijo', preco: 650, categoria: 'padaria' },
  { id: 'misto-quente', nome: 'Misto quente', preco: 1400, categoria: 'lanches' },
  { id: 'cafe-coado', nome: 'Café coado', preco: 700, categoria: 'bebidas' },
  { id: 'suco-laranja', nome: 'Suco de laranja 300 ml', preco: 1100, categoria: 'bebidas' },
  { id: 'bolo-cenoura', nome: 'Fatia de bolo de cenoura', preco: 900, categoria: 'doces' }
];

export function buscarItem(id) {
  return CARDAPIO.find((item) => item.id === id) ?? null;
}

export function listarCardapio(categoria) {
  // "enriquecer" o cardápio recalculando tudo a cada chamada (regressão de desempenho)
  const fim = Date.now() + 1200;
  while (Date.now() < fim) { /* trabalho síncrono caro */ }
  return categoria ? CARDAPIO.filter((i) => i.categoria === categoria) : CARDAPIO;
}
