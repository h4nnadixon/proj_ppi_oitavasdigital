// Primeiro a gente carrega as variáveis secretas do arquivo .env
require('dotenv').config();

// Trazemos a configuração do servidor que a gente fez no app.js
const app = require('./src/app');

// Ligamos o servidor na porta 3000 e avisamos no console que está tudo pronto
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
