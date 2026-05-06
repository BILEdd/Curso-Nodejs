// http cat : ver erros de servidores http com imagens de gatos
const http = require('http'); // modulo para criar servidores http
http.createServer((req, res) => {// req = request, res = response
    res.writeHead(200, {'Content-Type': 'text/plain'}) // 200 = status code de sucesso, Content-Type = tipo do conteúdo da resposta
    res.write('ola que funcione') // escreve a resposta para o cliente(que aparece no navegador)
    res.end() // finaliza a resposta, é necessário para que o cliente saiba que a resposta terminou
}).listen(1337); // listen = escuta a porta 1337, ou seja, o servidor estará disponível em http://localhost:1337