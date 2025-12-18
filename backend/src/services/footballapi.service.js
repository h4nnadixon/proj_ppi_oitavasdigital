const axios = require('axios');
const { getMockPlayers, playerStats2022 } = require('./mockPlayers.service');
const { getTeamPosition, getPositionInfo, getTeamStatistics, mockWorldCupParticipants } = require('./mockteams.service');

const api = axios.create({
  baseURL: 'https://api.football-data.org/v4',
  headers: {
    'X-Auth-Token': process.env.FOOTBALL_API_TOKEN
  }
});


// Copas do Mundo disponíveis
exports.fetchEditions = async () => {
  return [
    1998, 2002, 2006, 2010, 2014, 2018, 2022
  ];
};

// Seleções por edição
exports.fetchTeams = async (year) => {
  try {
    console.log(`Buscando seleções para a Copa do Mundo de ${year}`);
    
    // Verificar se temos dados mockados para este ano
    // Se o ano for 2022, ignoramos os dados mockados conforme solicitado
    if (year !== 2022 && mockWorldCupParticipants[year]) {
      console.log(`Usando dados mockados para ${year}`);
      const participants = mockWorldCupParticipants[year];
      
      const teams = participants.map((teamName, index) => {
        const position = getTeamPosition(teamName, year);
        const stats = getTeamStatistics(teamName, year, position);
        
        return {
          id: 1000 + index, // IDs mockados
          name: teamName,
          flag: null, // Sem bandeira nos dados mockados
          position: position,
          statistics: stats
        };
      });

      // Ordenar: Do 1º ao último lugar
      return teams.sort((a, b) => (a.position || 99) - (b.position || 99));
    }
    
    console.log('Token configurado:', process.env.FOOTBALL_API_TOKEN ? 'Sim' : 'Não');
    
    // Tentar buscar da API
    let response;
    let competitionCode = 'WC';
    
    try {
      const competitionsResponse = await api.get('/competitions');
      const competitions = competitionsResponse.data.competitions || [];
      
      const worldCup = competitions.find(comp => 
        comp.code === 'WC' || 
        (comp.type === 'CUP' && comp.name?.toLowerCase().includes('world cup'))
      );
      
      if (worldCup && worldCup.code) {
        competitionCode = worldCup.code;
        console.log(`Usando código de competição: ${competitionCode}`);
      }
      
      const url = `/competitions/${competitionCode}/teams`;
      console.log('Fazendo requisição para:', url);
      response = await api.get(url);
      
    } catch (apiError) {
      console.error('Erro na requisição à API externa:', apiError.message);
      
      // Fallback para dados mockados em caso de erro da API (inclusive 2022 se houver erro de rede)
      if (mockWorldCupParticipants[year]) {
        console.log(`Usando dados mockados como fallback para o ano ${year} devido a erro na API.`);
        const participants = mockWorldCupParticipants[year];
        const teams = participants.map((teamName, index) => {
          const position = getTeamPosition(teamName, year);
          const stats = getTeamStatistics(teamName, year, position);
          return {
            id: 1000 + index,
            name: teamName,
            flag: null,
            position: position,
            statistics: stats
          };
        });
        return teams.sort((a, b) => (a.position || 99) - (b.position || 99));
      }

      if (apiError.response?.status === 400 || apiError.response?.status === 404) {
        throw new Error(`A API não possui dados disponíveis para a Copa do Mundo de ${year}.`);
      }
      throw apiError;
    }
    
    if (!response.data || !response.data.teams) {
      throw new Error('Resposta da API não contém teams');
    }
    
    console.log(`Encontrados ${response.data.teams.length} times`);
    
    // Adicionar estatísticas aos times da API e ordenar
    const teamsFromApi = response.data.teams.map((team, index) => {
      const teamName = team.name;
      const position = getTeamPosition(teamName, year);
      const stats = getTeamStatistics(teamName, year, position);
      
      return {
        id: team.id,
        name: team.name,
        flag: team.crest,
        position: position,
        statistics: stats
      };
    });

    // Ordenar: Do 1º ao último lugar
    return teamsFromApi.sort((a, b) => (a.position || 99) - (b.position || 99));
  } catch (error) {
    console.error('Erro na requisição à API externa:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    throw error;
  }
};

// Detalhes da seleção
exports.fetchTeamDetails = async (teamId, year = null) => {
  try {
    console.log(`Buscando detalhes do time ID: ${teamId}${year ? ` para o ano ${year}` : ''}`);
    
    // Se o ano for anterior ou igual a 2018, usamos APENAS dados mockados
    if (year && year <= 2018) {
      console.log(`Ano ${year} detectado (edição histórica). Retornando dados mockados diretamente.`);
      
      const participants = mockWorldCupParticipants[year];
      if (participants) {
        const teamName = participants[teamId - 1000] || 'Seleção Desconhecida';
        const squad = getMockPlayers(teamName, year);
        const position = getTeamPosition(teamName, year);
        const stats = getTeamStatistics(teamName, year, position);
        const positionInfo = position ? {
          position: position,
          ...getPositionInfo(position)
        } : null;

        return {
          id: teamId,
          name: teamName,
          shortName: teamName,
          crest: null,
          flag: '⚽', // Bandeira padrão para históricos
          squad: squad,
          statistics: stats,
          position: position,
          worldCupInfo: positionInfo ? {
            year: year,
            position: positionInfo.position,
            description: positionInfo.text,
            medal: positionInfo.medal,
            class: positionInfo.class
          } : null
        };
      }
    }

    // Buscar detalhes do time na API para 2022 ou se não houver ano
    const response = await api.get(`/teams/${teamId}`);
    
    console.log('Campos disponíveis na resposta:', Object.keys(response.data));
    console.log('Squad existe?', !!response.data.squad);
    console.log('Tipo do squad:', typeof response.data.squad);
    console.log('Squad é array?', Array.isArray(response.data.squad));
    if (response.data.squad) {
      console.log('Tamanho do squad:', response.data.squad.length);
      if (response.data.squad.length > 0) {
        console.log('Primeiro jogador:', response.data.squad[0]);
      }
    }
    
    // Verificar diferentes possíveis campos para squad
    let squad = [];
    
    // Tentar diferentes campos possíveis
    if (response.data.squad && Array.isArray(response.data.squad) && response.data.squad.length > 0) {
      squad = response.data.squad.map(player => ({
        id: player.id,
        name: player.name,
        position: player.position || 'N/A'
      }));
    } else if (response.data.players && Array.isArray(response.data.players)) {
      squad = response.data.players.map(player => ({
        id: player.id,
        name: player.name,
        position: player.position || 'N/A'
      }));
    } else if (response.data.members && Array.isArray(response.data.members)) {
      squad = response.data.members.map(player => ({
        id: player.id,
        name: player.name,
        position: player.position || 'N/A'
      }));
    } else {
      console.log('Squad/players não encontrado ou vazio. Tentando buscar através da competição...');
      
      // Se temos o ano, tentar buscar através da competição
      if (year) {
        try {
          // Buscar times da competição
          const competitionsResponse = await api.get('/competitions');
          const competitions = competitionsResponse.data.competitions || [];
          
          const worldCup = competitions.find(comp => 
            comp.code === 'WC' || 
            (comp.type === 'CUP' && comp.name?.toLowerCase().includes('world cup'))
          );
          
          if (worldCup) {
            console.log(`Buscando times da competição ${worldCup.code}...`);
            const teamsResponse = await api.get(`/competitions/${worldCup.code}/teams`);
            
            // Encontrar o time específico na lista de times da competição
            const teamInCompetition = teamsResponse.data.teams?.find(t => t.id === teamId);
            
            if (teamInCompetition && teamInCompetition.squad) {
              console.log('Jogadores encontrados através da competição!');
              squad = teamInCompetition.squad.map(player => ({
                id: player.id,
                name: player.name,
                position: player.position || 'N/A'
              }));
            }
          }
        } catch (compError) {
          console.log('Erro ao buscar através da competição:', compError.message);
        }
      }
      
    }
    
    console.log(`Encontrados ${squad.length} jogadores`);
    
    // Se não encontrou jogadores e temos o ano, usar dados mockados
    if (squad.length === 0 && year) {
      console.log('Usando dados mockados para jogadores');
      const teamName = response.data.name || response.data.shortName;
      squad = getMockPlayers(teamName, year);
      console.log(`Gerados ${squad.length} jogadores mockados para ${teamName} em ${year}`);
    }
    
    // Buscar informações sobre a posição na copa
    let positionInfo = null;
    let teamStats = null;
    if (year) {
      const teamName = response.data.name || response.data.shortName;
      const position = getTeamPosition(teamName, year);
      teamStats = getTeamStatistics(teamName, year, position);
      if (position) {
        positionInfo = {
          position: position,
          ...getPositionInfo(position)
        };
        console.log(`Posição encontrada: ${position}º lugar para ${teamName} em ${year}`);
      }
    }
   //retorna os dados do time
    return {
      id: teamId,
      name: response.data.name || 'Nome não disponível',
      shortName: response.data.shortName || response.data.name,
      crest: response.data.crest || response.data.emblem,
      flag: response.data.crest || response.data.emblem,
      squad: squad,
      statistics: teamStats,
      position: positionInfo ? positionInfo.position : null,
      worldCupInfo: positionInfo ? {
        year: year,
        position: positionInfo.position,
        description: positionInfo.text,
        medal: positionInfo.medal,
        class: positionInfo.class
      } : null
    };
  } catch (error) {
    console.error('Erro ao buscar detalhes do time:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
    throw error;
  }
};

// Detalhes do jogador 
exports.fetchPlayerDetails = async (playerName, year = null) => {
  try {
    console.log(`Buscando detalhes para o jogador: ${playerName}, Ano: ${year}`);

    // Tentar buscar nas estatísticas detalhadas de 2022 (playerStats2022)
    const mockKey = Object.keys(playerStats2022).find(key => 
      playerName.includes(key) || key.includes(playerName)
    );

    if (mockKey) {
      console.log(`Dados encontrados em playerStats2022 para: ${mockKey}`);
      const mockData = playerStats2022[mockKey];
      return {
        id: playerName,
        ...mockData,
        stats: mockData
      };
    }

    // se for um ano antigo, busca nos dados mockados
    if (year && year !== 2022) {
      const participants = mockWorldCupParticipants[year];
      if (participants) {
        for (let i = 0; i < participants.length; i++) {
          const teamName = participants[i];
          const squad = getMockPlayers(teamName, year);
          const player = squad.find(p => p.name === playerName);
          if (player) {
            return {
              ...player,
              teamId: 1000 + i,
              teamName: teamName,
              year: year
            };
          }
        }
      }
    }

    //  Caso não encontre nada específico, retorna um objeto básico
    return {
      id: playerName,
      name: playerName,
      position: "Jogador",
      nationality: "N/A",
      dateOfBirth: "N/A",
      message: "Estatísticas detalhadas disponíveis apenas para os craques mapeados no sistema."
    };

  } catch (error) {
    console.error('Erro ao processar detalhes do jogador:', error.message);
    throw error;
  }
};
