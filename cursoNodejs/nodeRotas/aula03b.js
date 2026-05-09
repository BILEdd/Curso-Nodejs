const http = require('http');
const url = require('url');
const porta = 3000;
const host = '127.0.0.1';

const servidor = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const p = parsedUrl.query;

    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write('<h1>Dados recebidos</h1>');
    res.write('<p>Nome: ' + (p.nome || 'não informado') + '</p>');
    res.write('<p>Curso: ' + (p.curso || 'não informado') + '</p>');
    res.end();
});

servidor.listen(porta, host, () => {
    console.log('Servidor rodando em http://' + host + ':' + porta);
});