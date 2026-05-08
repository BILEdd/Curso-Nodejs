const http = require('http');
const fs = require('fs');
const porta = 3000;

const servidor = http.createServer((req, res) => {
    fs.readFile('site.html', (err, arquivo) => {
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.write(arquivo);
        return res.end();
    })

}); 
servidor.listen(porta, () => {
    console.log('Servidor rodando na porta ' + porta);
})