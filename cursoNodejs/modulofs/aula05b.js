const http = require('http');
const fs = require('fs');
const porta = 3000;

const servidor = http.createServer((req, res) => {
    fs.appendFile('site.txt','opa shor' (err) => { // Adiciona o texto "opa shor" ao arquivo site.txt
        if (err) throw err;
        console.log('Texto adicionado ao arquivo site.txt');
    });
});
