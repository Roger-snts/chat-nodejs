class Recebedor {
    constructor({ messageHistory }){
        this.messageHistory = messageHistory;
    }

    getAll = () => this.messageHistory;
}

module.exports = Recebedor;
