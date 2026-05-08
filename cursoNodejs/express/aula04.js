
const http = require('http')
const porta = process.env.PORT // porta onde o servidor vai escutar, usando a variável de ambiente PORT para ser compatível com plataformas como Heroku

const servidor = http.createServer((req, res) => {
    res.servStatusCode = 200
    res.writeHead(200, {'Content-Type': 'text/html'})
    res.end('<h1>Servidor rodando na porta </h1>')
}).listen(porta|| 3000, () => {
    console.log('Servidor rodando na porta ' + (porta || 3000))
})