const Enviador = require('./Services/Enviar/enviador');
const Recebedor = require('./Services/Receber/recebedor');

const messages = [];

const enviar = new Enviador({ messageHistory: messages });
const receber = new Recebedor({ messageHistory: messages });

enviar.send('Eu', 'Olá, tudo bem?');

console.log(receber.getAll());
