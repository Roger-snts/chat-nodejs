# 💬 Chat Local em Node.js

Um projeto prático de servidor HTTP e chat em tempo real entre navegadores locais, desenvolvido **sem dependências externas** (utilizando apenas módulos nativos do Node.js). 

O objetivo deste projeto foi explorar os fundamentos do desenvolvimento backend com Node.js, arquitetura modular com CommonJS (`module.exports` / `require`), manipulação de *streams* HTTP e comunicação cliente-servidor via API REST.

---

## 🧠 Conceitos Práticos Aplicados

* **Arquitetura Modular (CommonJS):** Separação de responsabilidades utilizando classes exportadas com `module.exports`.
* **Servidor HTTP Nativo (`http`):** Criação de rotas manuais (`GET` e `POST`), definição de cabeçalhos (`Content-Type`) e códigos de status HTTP (`200`, `201`, `404`).
* **Leitura de Streams (`req.on('data')` / `req.on('end')`):** Montagem manual do corpo de requisições `POST` enviadas em pacotes pela rede.
* **Manipulação de Arquivos e Caminhos (`fs` e `path`):** Leitura e entrega dinâmica da interface HTML ao navegador.
* **Frontend Assíncrono (`fetch`):** Envio de mensagens, polling periódico para atualização da conversa, envio via tecla `Enter` e rolagem automática do chat.

---

## 📁 Estrutura do Projeto

```text
├── Core/
│   └── server.js          # Servidor HTTP, gerenciamento de rotas e entrega do HTML
├── Services/
│   ├── Enviar/
│   │   └── enviador.js    # Classe responsável por registrar novas mensagens no histórico
│   └── Receber/
│       └── recebedor.js   # Classe responsável por consultar e retornar as mensagens
└── index.html             # Interface web para envio e visualização em tempo real
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
* [Node.js](https://nodejs.org) instalado na máquina.

### Passo a passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd nome-do-repositorio
   ```

3. **Inicie o servidor Node.js:**
   ```bash
   node Core/server.js
   ```
   Você verá no terminal: `Servidor rodando na porta http://localhost:3000`

4. **Teste a comunicação entre navegadores:**
   * Abra **duas abas ou dois navegadores** diferentes lado a lado.
   * Acesse **`http://localhost:3000`** em ambos.
   * Defina nomes diferentes no campo de usuário (ex: *Navegador 1* e *Navegador 2*) e troque mensagens em tempo real!

---

## 🔌 Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/` | Retorna a interface HTML do chat. |
| `GET` | `/messages` | Retorna o histórico completo de mensagens em formato JSON. |
| `POST` | `/send` | Recebe um JSON `{ "author": "...", "text": "..." }` e salva a mensagem. |

---

## 🔮 Próximos Passos (Evoluções Futuras)

* [ ] Migrar o servidor HTTP puro para o framework **Express**.
* [ ] Adicionar persistência de dados salvando o histórico em um arquivo `.json` ou banco de dados.
* [ ] Substituir o *polling* (`setInterval`) por comunicação bidirecional instantânea com **WebSockets**.
