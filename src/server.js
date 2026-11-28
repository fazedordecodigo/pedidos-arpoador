import http from 'node:http';
import { listarCardapio } from './cardapio.js';
import { calcularTotal } from './pedido.js';

function json(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

export function criarServidor() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && url.pathname === '/saude') return json(res, 200, { ok: true });
    if (req.method === 'GET' && url.pathname === '/cardapio') {
      return json(res, 200, listarCardapio(url.searchParams.get('categoria')));
    }
    if (req.method === 'GET' && url.pathname === '/horario') return json(res, 200, { abre: '06:00', fecha: '20:00' });
    if (req.method === 'POST' && url.pathname === '/pedido/total') {
      let corpo = '';
      req.on('data', (c) => (corpo += c));
      req.on('end', () => {
        try {
          const { itens, cupom, bairro } = JSON.parse(corpo || '{}');
          json(res, 200, calcularTotal(itens, { cupom, bairro }));
        } catch (e) {
          json(res, 400, { erro: e.message });
        }
      });
      return;
    }
    json(res, 404, { erro: 'Rota não encontrada' });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const porta = Number(process.env.PORT ?? 3000);
  criarServidor().listen(porta, () => console.log(`Padaria Arpoador em http://localhost:${porta}`));
}
