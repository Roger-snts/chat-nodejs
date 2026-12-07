const fs = require('fs');
const path = require('path');
const http = require('http');
const Enviador = require('../Services/Enviar/enviador');
const Recebedor = require('../Services/Receber/recebedor');

const messages = [];
const enviar = new Enviador({ messageHistory: messages });
const receber = new Recebedor({ messageHistory: messages });

enviar.send('Sistema', 'Inicializado com Sucesso!');

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/'){
        const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'));
        res.writeHead(200, { 'Content-Type' : 'text/html; charset=utf-8' });
        
        return res.end(html);
    }

    if (req.method === 'GET' && req.url === '/messages') {
        const list =  receber.getAll();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8'});
        
        return res.end(JSON.stringify(list));
    }

    if (req.method === 'POST' && req.url === '/send'){
        let body = '';

        req.on('data', stream => {
            body += stream.toString();
        })

        req.on('end', () => {
            const { author, text } = JSON.parse(body);
            enviar.send(author, text);

            res.writeHead(201, { 'Content-Type' : 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ status: 'Mensagem enviada!' }))
        })
        
        return;
    }
});

server.listen(3000, () => {
    console.log('Servidor rodando na porta http://localhost:3000');
});