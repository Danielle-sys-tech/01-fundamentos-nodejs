import { fastify } from 'fastify';

const server = fastify();

server.get('/', (req, res)=>{
return 'Home - Cadastro de usuarios';
});

server.get('/users', (req, res)=>{
return 'Listagem de usuarios';
});

server.post('/users', (req, res)=>{
return 'Cadastro de usuarios';
});

server.put('/users/:id', (req, res)=>{
return `Atualização do usuário ${req.params.id}`;
});


server.delete('/users/:id', (req, res)=>{
return `Exclusão do usuário ${req.params.id}`;
});

server.get('/users/:userId/pedidos/:pedidoId', (req, res) => {
    // const userId = req.params.userId;
    // const pedidoId = req.params.pedidoId;
    const{pedidoId, userId} = req.params;
    return `Detalhes do Pedido com ID: ${pedidoId} do Usuário com ID: ${userId}`;
});


server.listen({port: 3000}, (err, address) => {
if (err) {
console.error(err);
}
console.log( `Servidor rodando em ${address} ` );
});