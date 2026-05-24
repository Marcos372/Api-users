const express = require('express');
const app = express();
const port = 3000;
app.use(express.json()); // para o express conseguir ler arquivos json no body.

const users = 
[ 
    {id: 1, nome: "Marcos", senha: "1234"},
    {id: 2, nome: "Samara", senha: "4321"},
    {id: 3, nome: "João", senha: "3422"},
    {id: 4, nome: "José", senha: "2341"},
    {id: 5, nome: "Fernando", senha: "2456"},
    
]

// função para fazer busca por parametro de um user por id.

function buscaPorId(id){
    return users.filter(user => user.id == id)
}

// pegar index do objeto no array por id.

function buscarIndexUsers(id){
    return users.findIndex( user => user.id == id)
}

//mostra a rota, ('/') significa caminho raiz 
app.get('/', (req, res)=> {  
    res.send("Bem vindo, as rotas disponíveis são: users, insta."); // res: resposta. send: qual resposta enviar
});

app.get('/users', (req, res) => {
    res.send(users);
})

app.post("/users", (req, res) => {
    users.push(req.body)
    res.status(201).send("Usuário cadastrado com sucesso!")
})

// rota para fazer busca por id usando a função buscaPorId().
// no insomnia ficaria assim: http://localhost:3000/users/1  -  esse 1 é o id do user.

app.get('/users/:id', (req, res) => {
    res.json(buscaPorId(req.params.id)) // req.params.id > pegar da requisição o parametro id.
})


app.delete('/users/:id', (req, res) => {
    let index = buscarIndexUsers(req.params.id)
    users.splice(index, 1)
    res.send("User excluído com sucesso.")
})


app.get('/insta', (req, res) => {
    res.send("marcos_sps1");
})


app.listen(port, () => {console.log('Servidor ON!')})


