const fs = require('fs');

class Enviar {
    constructor({ filePath }) {
        this.filePath = filePath;
    }

    send(author, text) {
        let history = [];
        if (fs.existsSync(this.filePath)) {
            const data = fs.readFileSync(this.filePath, 'utf-8');
            history = JSON.parse(data);
        }
        history.push({ author, text });
        fs.writeFileSync(this.filePath, JSON.stringify(history, null, 2));
    }
}

module.exports = Enviar;
