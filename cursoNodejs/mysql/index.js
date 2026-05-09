(async()=>{
    const db = require('./db')
    console.log("conectando ao banco de dados...")
    

    console.log("todos os clientes ")
    const clientes = await db.todosClientes()
    
    console.log("inserir cliente")
    const inserindo = await db.inserirCliente({nome: "queiroz", idade: 30})
    console.log("cliente inserido com sucesso!")
    console.log(inserindo)
    console.log(clientes)
}  )()