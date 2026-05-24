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

//mostra a rota, ('/') significa caminho raiz 
app.get('/', (req, res)=> {  
    res.send("Bem vindo, as rotas disponíveis são: users, insta."); // res: resposta. send: qual resposta enviar
});

app.get('/users', (req, res) => {
    res.send(users);
})

app.post("/users", (req, res) =>{
    users.push(req.body)
    res.status(201).send("Usuário cadastrado com sucesso!")
})

app.get('/insta', (req, res) => {
    res.send("marcos_sps1");
})


app.listen(port, () => {console.log('Servidor ON!')})


