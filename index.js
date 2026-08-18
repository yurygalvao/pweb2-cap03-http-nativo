// Atividade Cap. 3 — Servidor HTTP com a biblioteca padrão (node:http).
//
// Implemente aqui um servidor que atenda às 10 rotas descritas no README.md.
//
// Regras essenciais:
//   - Use o módulo nativo `node:http` (NÃO use Express — o objetivo é sentir "na mão").
//   - O servidor deve ouvir em `process.env.PORT || 3000`.
//   - Resolva UMA rota por commit, seguindo o padrão de mensagens em COMMITS.md.
//   - A cada push, o autograder roda sozinho e mostra o resultado na aba "Actions".
//
// Ponto de partida (descomente e desenvolva):
//
// import http from 'node:http';
//
// const PORT = process.env.PORT || 3000;
//
// const server = http.createServer((req, res) => {
//   // dica: use req.method, req.url e req.headers para decidir a resposta
// });
//
// server.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));

import http from 'node:http';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const method = req.method;
  const url = req.url;

  // Configura cabeçalho padrão UTF-8
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  // 1. GET / -> "Olá, Mundo!"
  if (method === 'GET' && url === '/') {
    res.statusCode = 200;
    return res.end('Olá, Mundo!');
  }

  // 2. GET /sobre -> 200 text/html com <h1>Sobre</h1>
  if (method === 'GET' && url === '/sobre') {
    res.statusCode = 200;
    return res.end('<h1>Sobre</h1>');
  }

  // 3. GET /saudacao/:nome -> "Olá, {nome}!"
  if (method === 'GET' && url.startsWith('/saudacao/')) {
    const nome = url.split('/saudacao/')[1];
    res.statusCode = 200;
    return res.end(`Olá, ${nome}!`);
  }

  // 4. POST /echo -> devolve o corpo recebido
  if (method === 'POST' && url === '/echo') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end(body);
    });
    return;
  }

  // 5. PUT /itens/:id -> "Item {id} atualizado"
  if (method === 'PUT' && url.startsWith('/itens/')) {
    const id = url.split('/itens/')[1];
    res.statusCode = 200;
    return res.end(`Item ${id} atualizado`);
  }

  // 6. DELETE /itens/:id -> 204 sem corpo
  if (method === 'DELETE' && url.startsWith('/itens/')) {
    res.statusCode = 204;
    return res.end();
  }

  // 7. PATCH /config -> "Configuração atualizada"
  if (method === 'PATCH' && url === '/config') {
    res.statusCode = 200;
    return res.end('Configuração atualizada');
  }

  // 8. HEAD /status -> 200 com cabeçalho X-Status: ok
  if (method === 'HEAD' && url === '/status') {
    res.statusCode = 200;
    res.setHeader('X-Status', 'ok');
    return res.end();
  }

  // 9. GET /agente -> resposta varia conforme User-Agent
  if (method === 'GET' && url === '/agente') {
    const userAgent = (req.headers['user-agent'] || '').toLowerCase();
    res.statusCode = 200;

    if (userAgent.includes('curl')) {
      return res.end('Você é o cURL');
    }
    if (userAgent.includes('chrome') || userAgent.includes('mozilla')) {
      return res.end('Você é um navegador');
    }
    return res.end('Agente desconhecido');
  }

  // 10. GET /secreto -> protegido por X-Senha
  if (method === 'GET' && url === '/secreto') {
    const senha = req.headers['x-senha'];
    if (senha) {
      res.statusCode = 200;
      return res.end('Acesso liberado');
    }
    res.statusCode = 401;
    return res.end('Acesso negado');
  }

  // Rota inexistente -> 404
  res.statusCode = 404;
  res.end('Página Não Encontrada');
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});