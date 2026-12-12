const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
const express = require('express'); 
const Enviador = require('../Services/Enviar/enviador');
const Recebedor = require('../Services/Receber/recebedor');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Ensina o Express a ler JSON's nas requisições (body)
app.use(express.json());
app.use(express.static('public'));

const historyPath = path.join(__dirname, '..', 'messages.json');
const enviar = new Enviador({ filePath: historyPath });
const receber = new Recebedor({ filePath: historyPath });

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.get('/messages', (req, res) => {
    const list = receber.getAll();
    res.json(list);
});

app.post('/send', (req, res) => {
    const { author, text } = req.body;
    enviar.send(author, text);
    io.emit('nova_mensagem', { author, text });
    res.status(201).json({ status: 'Mensagem enviada!' });
});

io.on('connection', (socket) => {
    console.log('Novo usuário conectado: ', socket.id);
});

server.listen(3000, () => {
    console.log('Servidor rodando na porta http://localhost:3000');
});