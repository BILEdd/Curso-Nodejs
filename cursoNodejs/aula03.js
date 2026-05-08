const http = require('http'); // modulo para criar servidores http
const url = require('url'); // modulo para trabalhar com urls, vamos usar para extrair a parte da url que o cliente está acessando e responder de acordo com isso
const porta = 3000; // porta onde o servidor vai escutar
const host = '127.0.0.1'; // endereço IP onde o servidor vai escutar

const servidor = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'}) // agora é text/html para que o navegador interprete como html e não como texto simples 
    if(req.url == '/'){
        res.write('<h1>OIIII funciona </h1>')
    }else if (req.url == '/canal'){
        res.write('<h1>Bem-vindo ao canal chefe </h1>')
    }else if (req.url == '/node'){
        res.write('<h1>Bem-vindo ao curso de  node </h1>')
    }else if (req.url == '/meubem'){
        res.write('<h1>marcelly linda </h1>')
    }
    // nas linhas de cima estamos verificando a url da requisição e respondendo com um conteúdo diferente para cada url(rotas)

    res.end()

}) 
servidor.listen(porta, host)                  