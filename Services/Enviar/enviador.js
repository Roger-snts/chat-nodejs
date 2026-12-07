class Enviar {
    constructor({ messageHistory }) {
        this.messageHistory = messageHistory;
    }

    send(author, text) {
        this.messageHistory.push({ author, text });
    }
}

module.exports = Enviar;
