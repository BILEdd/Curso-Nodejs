const express = require('express')
const rotas = require('./rotas/aula07')
const porta = process.env.PORT || 3000
const app = express()

app.use('/',rotas)// aqui estamos usando o método app.use para montar as rotas definidas no arquivo aula07.js na raiz do nosso aplicativo. Isso significa que todas as rotas definidas em aula07.js estarão disponíveis a partir da URL base do nosso servidor. Por exemplo, se aula07.js define uma rota GET para /:cursoid, essa rota estará acessível em http://localhost:3000/:cursoid.
app.get('/a', (req, res) => { // aqui estamos definindo uma rota GET para o caminho /a. Quando um cliente fizer uma solicitação GET para essa rota, a função de callback será executada, e a resposta enviada de volta ao cliente será 'teste'. Isso é útil para testar se o servidor está funcionando corretamente e respondendo às solicitações.
    res.send('teste') 
})
app.listen(porta, () => {
    console.log(`Servidor rodando `)
})