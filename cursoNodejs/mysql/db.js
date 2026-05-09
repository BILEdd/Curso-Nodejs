const conectar = async()=>{                                                                                                                      // async é uma palavra-chave que indica que a função é assíncrona, ou seja, ela pode conter operações que levam algum tempo para serem concluídas, como acessar um banco de dados ou fazer uma requisição HTTP. O uso de async permite que a função retorne uma Promise, o que facilita o tratamento de operações assíncronas usando a sintaxe de await.
    
    if (global.conexao && global.conexao.state !== 'disconnected') {                                                                    // aqui estamos verificando se a variável global.conexao existe e se o estado da conexão não é 'disconnected'. Isso é importante para evitar criar uma nova conexão com o banco de dados toda vez que a função conectar for chamada, o que pode levar a problemas de desempenho e esgotamento de recursos. Se a conexão já estiver estabelecida e ativa, a função retorna a conexão existente.
        return global.conexao
    }
    
    const mysql = require('mysql2/promise') 
    const con = mysql.createConnection("mysql://root:LizMaria10!@localhost:3306/cliente_node") 
    console.log('Conectado ao banco de dados')
    global.conexao = con 
    return con
}
                                                                                                                                                                                            // get
const todosClientes = async()=>{
    const con = await conectar()
    const [linhas] = await con.query('SELECT * FROM cliente') 
    return linhas
}
const todosNomes = async ()=>{
    const con = await conectar()
    const [linhas ] = await con.query('SELECT nome FROM cliente')
    return linhas
}
const todasIdades = async() =>{
    const con = await conectar()
    const [linhas ] = await con.query('SELECT idade FROM cliente')
    return linhas
}
                                                                                                                                                                // post
const inserirCliente = async(cliente)=>{
    const con = await conectar()
    const sql = 'INSERT INTO cliente (nome, idade) VALUES (?, ?)'
    const [linhas] = await con.query(sql, [cliente.nome, cliente.idade])
    return linhas
}


module.exports = {conectar, todosClientes, inserirCliente}