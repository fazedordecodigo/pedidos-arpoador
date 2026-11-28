// Regras de cupom. O desconto vale só sobre os itens, nunca sobre a taxa de entrega.
export const CUPONS = {
  BEMVINDO10: { tipo: 'percentual', valor: 10, minimo: 0 },
  CAFE5: { tipo: 'fixo', valor: 500, minimo: 2000 }
};

export function calcularDesconto(subtotal, codigo) {
  if (!codigo) return 0;
  const cupom = CUPONS[codigo.toUpperCase()];
  if (!cupom) throw new Error(`Cupom inválido: ${codigo}`);
  if (subtotal < cupom.minimo) return 0;
  if (cupom.tipo === 'percentual') return Math.round((subtotal * cupom.valor) / 100);
  return Math.min(cupom.valor, subtotal);
}
