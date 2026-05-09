const express = require('express');
const rotas = express.Router();
const app = express();

let cursoInfo = [ // aqui estamos criando um array de objetos, onde cada objeto representa um curso, com o nome do curso e uma breve descrição. Esse array será usado para simular um banco de dados de cursos, permitindo que possamos buscar informações sobre os cursos usando as rotas definidas abaixo.
    {'curso': 'Nodejs', 'info': 'Curso de Nodejs'},
    {'curso': 'JavaScript', 'info': 'Curso de JavaScript'},
    {'curso': 'Python', 'info': 'Curso de Python'},
    {'curso': 'Java', 'info': 'Curso de Java'}
] 

rotas.get('/', (req, res) => {
    res.json({ola: 'Seja bem vindo'})// resposta em json(json é um formato de dados leve e fácil de ler, usado para transmitir dados entre um servidor e um cliente)
})
rotas.get('/:cursoid', (req,res)=>{
    const curso = req.params.cursoid // aqui estamos usando o req.params para acessar o parâmetro de rota chamado cursoid, que é definido na rota como :cursoid. O valor desse parâmetro será o nome do curso que o usuário deseja buscar. Por exemplo, se o usuário acessar a rota /Nodejs, o valor de cursoid será 'Nodejs'.
    const cursoI = cursoInfo.find(i=>i.curso == curso) // percorremos o array cursoInfo usando o método find para encontrar o objeto que tem a propriedade curso igual ao valor do parâmetro cursoid. Se encontrarmos um objeto correspondente, ele será armazenado na variável cursoI. Caso contrário, cursoI será undefined.
    if(!cursoI){ // aqui estamos verificando se cursoI é undefined, o que significa que não encontramos um curso correspondente ao nome fornecido pelo usuário. Se isso acontecer, retornamos uma resposta com status 404 (Not Found) e um objeto JSON contendo uma mensagem de erro e o nome do curso pesquisado.
        res.status(404).json({error: 'Curso não encontrado', cursoPesquisado: curso}) // caso contrário, se cursoI for encontrado, retornamos uma resposta com status 200 (OK) e o objeto JSON contendo as informações do curso encontrado.
    }else{
        res.status(200).json(cursoI) // aqui estamos retornando uma resposta com status 200 (OK) e o objeto JSON contendo as informações do curso encontrado, que é armazenado na variável cursoI.
    }

})
module.exports = rotas