// Aqui a gente importa a api para poder mexer com os dados que a gente quer     
const api = require('../services/footballapi.service');


 // Essa função aqui serve pra listar todas as edições da Copa que a gente cadastrou, de 1998 até 2022
 // É o que faz aqueles cards de anos aparecerem lá na página inicial pro usuário escolher
 
exports.getEditions = async (req, res) => {
  try {
    // Chama o serviço pra trazer os anos das Copas
    const editions = await api.fetchEditions();
    res.json(editions);
  } catch (error) {
    // Se der ruim, manda código 500 e diz que o servidor teve um problema
    console.error('Erro ao buscar edições:', error.message);
    res.status(500).json({ error: 'Erro ao buscar edições' });
  }
};


 // Quando o usuário escolhe um ano, essa função traz todas as seleções que jogaram aquela Copa.

exports.getTeamsByYear = async (req, res) => {
  try {
    const year = req.params.year;
    console.log('Buscando seleções para o ano:', year);
    
    // Pede pro serviço a lista de times daquele ano.
    const teams = await api.fetchTeams(year);
    res.json(teams);
  } catch (error) {
    // Mostra no log do servidor o que aconteceu de errado pra gente poder consertar.
    console.error('Erro ao buscar seleções:', error.message);
    console.error('Stack:', error.stack);
    
    // Devolve um erro 500 explicando por que não deu pra listar as seleções.
    res.status(500).json({ 
      error: 'Erro ao buscar seleções',
      message: error.message,
      details: error.response?.data || 'Sem detalhes adicionais'
    });
  }
};


 // Essa parte traz tudo de uma seleção: elenco, como ela foi na Copa, a posição final, etc.

exports.getTeamDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const year = req.params.year || req.query.year || null;
    
    console.log('Buscando detalhes do time ID:', id, year ? `para o ano ${year}` : '');
    
    const team = await api.fetchTeamDetails(id, year ? Number(year) : null);
    res.json(team);
  } catch (error) {
    console.error('Erro ao buscar detalhes da seleção:', error.message);
    
    res.status(500).json({ 
      error: 'Erro ao buscar seleção',
      message: error.message,
      details: error.response?.data || 'Sem detalhes adicionais'
    });
  }
};


 // Aqui é onde a gente pega as informações detalhadas de cada jogador, tipo o nascimento e as estatísticas dele.

exports.getPlayerDetails = async (req, res) => {
  try {
    const id = req.params.id; // O "id" aqui na verdade é o nome do jogador, que a gente usa pra procurar.
    const year = req.params.year || req.query.year || null;
    
    console.log('Buscando detalhes do jogador ID/Nome:', id, year ? `para o ano ${year}` : '');
    
    // O serviço vai direto no nosso arquivo de dados procurar o jogador pelo nome.
    const player = await api.fetchPlayerDetails(id, year ? Number(year) : null);
    res.json(player);
  } catch (error) {
    console.error('Erro ao buscar jogador:', error.message);
    res.status(500).json({ error: 'Erro ao buscar jogador', message: error.message });
  }
};
