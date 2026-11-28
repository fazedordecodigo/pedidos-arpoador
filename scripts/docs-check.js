// Critério de verificação: toda rota de src/server.js está documentada em docs/API.md.
import { readFileSync } from 'node:fs';

const codigo = readFileSync(new URL('../src/server.js', import.meta.url), 'utf8');
const docs = readFileSync(new URL('../docs/API.md', import.meta.url), 'utf8');
const rotas = [...codigo.matchAll(/req\.method === '(\w+)' && url\.pathname === '([^']+)'/g)].map((m) => `${m[1]} ${m[2]}`);
const faltando = rotas.filter((r) => !docs.includes(r));
console.log(`Rotas no código: ${rotas.join(', ')}`);
if (faltando.length) {
  console.error(`FALHOU: rotas sem documentação em docs/API.md: ${faltando.join(', ')}`);
  process.exit(1);
}
console.log('OK: docs/API.md cobre todas as rotas.');
