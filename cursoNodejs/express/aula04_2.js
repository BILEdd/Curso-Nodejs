const express = require('express')
const app = express()
const porta = process.env.PORT || 3000

app.get('/', (req, res) => {
    res.send('<h1>Bem-vindo ao curso de Node.js com Express!</h1>')
})
app.get('/oimar', (req , res) =>{
    res.json('rotas com express')
})
app.listen(porta)
    