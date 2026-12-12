const fs = require('fs');

class Recebedor {
    constructor({ messageHistory, filePath }){
        this.messageHistory = messageHistory;
        this.filePath = filePath;
    }

    getAll () {
        if (!fs.existsSync(this.filePath)){
            return [];
        } else {
            const data = fs.readFileSync(this.filePath, 'utf-8');
            return JSON.parse(data);
        }
    }
}

module.exports = Recebedor;
