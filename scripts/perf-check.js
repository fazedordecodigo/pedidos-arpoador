// Critério de verificação: o cardápio responde em menos de LIMITE_MS (padrão 1000 ms) no p95.
import { criarServidor } from '../src/server.js';

const LIMITE_MS = Number(process.env.LIMITE_MS ?? 1000);
const REQS = Number(process.env.REQS ?? 50);
const srv = criarServidor().listen(0);
const url = `http://localhost:${srv.address().port}/cardapio`;
const tempos = [];
for (let i = 0; i < REQS; i++) {
  const t0 = performance.now();
  await (await fetch(url)).json();
  tempos.push(performance.now() - t0);
}
srv.close();
tempos.sort((a, b) => a - b);
const p95 = tempos[Math.floor(tempos.length * 0.95) - 1];
console.log(`p95 /cardapio: ${p95.toFixed(1)} ms (limite ${LIMITE_MS} ms, ${REQS} requisições)`);
if (p95 >= LIMITE_MS) {
  console.error('FALHOU: o cardápio está acima do limite.');
  process.exit(1);
}
console.log('OK: dentro do limite.');
