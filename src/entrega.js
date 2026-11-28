// Taxa de entrega por bairro, em centavos. Bairro fora da lista: sem entrega.
export const TAXAS = {
  'ipanema': 500,
  'copacabana': 600,
  'leblon': 700,
  'botafogo': 900
};

export function taxaEntrega(bairro) {
  if (!bairro) return 0; // retirada no balcão
  const taxa = TAXAS[bairro.trim().toLowerCase()];
  if (taxa === undefined) throw new Error(`Não entregamos em ${bairro}`);
  return taxa;
}
