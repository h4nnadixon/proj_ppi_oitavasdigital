const express = require('express');
const cors = require('cors');
const routes = require('./routes/worldcup.routes');

const app = express();

// Configuramos o servidor para aceitar pedidos de fora e entender dados em JSON
app.use(cors());
app.use(express.json());

// Definimos que as rotas da Copa começam em '/api/worldcup' e exportamos o app
app.use('/api/worldcup', routes);

module.exports = app;
