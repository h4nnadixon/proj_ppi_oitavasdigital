// dados mockados de seleções de 1998 a 2018 (2022 vem da API)
const mockWorldCupParticipants = {
  1998: [
    'Brazil', 'France', 'Germany', 'Argentina', 'Spain', 'Italy', 'Netherlands', 'England', 
    'Mexico', 'Nigeria', 'Croatia', 'Norway', 'Morocco', 'Japan', 'South Korea', 'Paraguay', 
    'Denmark', 'USA', 'Saudi Arabia', 'Scotland', 'Austria', 'Bulgaria', 'Belgium', 'South Africa', 
    'Chile', 'Cameroon', 'Colombia', 'Romania', 'Yugoslavia', 'Iran', 'Tunisia', 'Jamaica'
  ],
  2002: [
    'Brazil', 'Germany', 'Turkey', 'South Korea', 'Spain', 'England', 'Senegal', 'USA', 
    'Japan', 'Denmark', 'Mexico', 'Ireland', 'Italy', 'Sweden', 'Belgium', 'Paraguay', 
    'Argentina', 'France', 'Portugal', 'Uruguay', 'Cameroon', 'Nigeria', 'Costa Rica', 'Poland', 
    'Russia', 'Croatia', 'Ecuador', 'South Africa', 'Tunisia', 'Slovenia', 'China', 'Saudi Arabia'
  ],
  2006: [
    'Italy', 'France', 'Germany', 'Portugal', 'Brazil', 'Argentina', 'England', 'Ukraine', 
    'Spain', 'Switzerland', 'Netherlands', 'Ecuador', 'Ghana', 'Australia', 'Mexico', 'Sweden', 
    'Ivory Coast', 'Czech Republic', 'Croatia', 'South Korea', 'Japan', 'USA', 'Trinidad and Tobago', 
    'Saudi Arabia', 'Tunisia', 'Iran', 'Togo', 'Angola', 'Paraguay', 'Costa Rica', 'Poland', 'Serbia and Montenegro'
  ],
  2010: [
    'Spain', 'Netherlands', 'Germany', 'Uruguay', 'Argentina', 'Brazil', 'Ghana', 'Paraguay', 
    'Japan', 'Chile', 'Portugal', 'Slovakia', 'USA', 'England', 'Mexico', 'South Korea', 
    'Ivory Coast', 'Slovenia', 'Switzerland', 'South Africa', 'Australia', 'Italy', 'France', 'Denmark', 
    'Greece', 'Serbia', 'New Zealand', 'Honduras', 'Cameroon', 'Nigeria', 'Algeria', 'North Korea'
  ],
  2014: [
    'Germany', 'Argentina', 'Netherlands', 'Brazil', 'Colombia', 'Belgium', 'France', 'Costa Rica', 
    'Chile', 'Mexico', 'Switzerland', 'Uruguay', 'Greece', 'Nigeria', 'Algeria', 'USA', 
    'Ecuador', 'Portugal', 'Croatia', 'Bosnia and Herzegovina', 'Ivory Coast', 'Italy', 'Spain', 'England', 
    'Russia', 'South Korea', 'Japan', 'Australia', 'Cameroon', 'Ghana', 'Honduras', 'Iran'
  ],
  2018: [
    'France', 'Croatia', 'Belgium', 'England', 'Uruguay', 'Brazil', 'Sweden', 'Russia', 
    'Spain', 'Denmark', 'Mexico', 'Portugal', 'Switzerland', 'Japan', 'Argentina', 'Colombia', 
    'South Korea', 'Germany', 'Nigeria', 'Serbia', 'Peru', 'Iran', 'Senegal', 'Morocco', 
    'Iceland', 'Costa Rica', 'Tunisia', 'Saudi Arabia', 'Egypt', 'Poland', 'Australia', 'Panama'
  ]
};

// dados sobre as posições das seleções em cada Copa do Mundo
const worldCupPositions = {
  1998: {
    'France': 1, 'Brazil': 2, 'Croatia': 3, 'Netherlands': 4,
    'Argentina': 5, 'Italy': 6, 'Germany': 7, 'Denmark': 8,
    'England': 9, 'Yugoslavia': 10, 'Romania': 11, 'Nigeria': 12,
    'Mexico': 13, 'Paraguay': 14, 'Norway': 15, 'Chile': 16,
    'Spain': 17, 'Morocco': 18, 'Belgium': 19, 'Iran': 20,
    'Colombia': 21, 'Tunisia': 22, 'Austria': 23, 'South Africa': 24,
    'Cameroon': 25, 'Chile': 26, 'Japan': 27, 'Jamaica': 28,
    'Austria': 29, 'Scotland': 30, 'Saudi Arabia': 31, 'Bulgaria': 32
  },
  2002: {
    'Brazil': 1, 'Germany': 2, 'Turkey': 3, 'South Korea': 4,
    'Spain': 5, 'England': 6, 'Senegal': 7, 'USA': 8,
    'Japan': 9, 'Denmark': 10, 'Mexico': 11, 'Ireland': 12,
    'Sweden': 13, 'Belgium': 14, 'Italy': 15, 'Paraguay': 16,
    'South Africa': 17, 'Argentina': 18, 'Costa Rica': 19, 'Cameroon': 20,
    'Portugal': 21, 'Russia': 22, 'Croatia': 23, 'Ecuador': 24,
    'Poland': 25, 'Uruguay': 26, 'Nigeria': 27, 'France': 28,
    'Tunisia': 29, 'Slovenia': 30, 'China': 31, 'Saudi Arabia': 32
  },
  2006: {
    'Italy': 1, 'France': 2, 'Germany': 3, 'Portugal': 4,
    'Brazil': 5, 'Argentina': 6, 'England': 7, 'Ukraine': 8,
    'Spain': 9, 'Switzerland': 10, 'Netherlands': 11, 'Ecuador': 12,
    'Ghana': 13, 'Australia': 14, 'Mexico': 15, 'Sweden': 16,
    'Poland': 17, 'Costa Rica': 18, 'Paraguay': 19, 'Croatia': 20,
    'Czech Republic': 21, 'Ivory Coast': 22, 'South Korea': 23, 'Japan': 24,
    'USA': 25, 'Tunisia': 26, 'Iran': 27, 'Serbia and Montenegro': 28,
    'Angola': 29, 'Trinidad and Tobago': 30, 'Saudi Arabia': 31, 'Togo': 32
  },
  2010: {
    'Spain': 1, 'Netherlands': 2, 'Germany': 3, 'Uruguay': 4,
    'Argentina': 5, 'Brazil': 6, 'Ghana': 7, 'Paraguay': 8,
    'Japan': 9, 'Chile': 10, 'Portugal': 11, 'Slovakia': 12,
    'USA': 13, 'England': 14, 'Mexico': 15, 'South Korea': 16,
    'Ivory Coast': 17, 'Slovenia': 18, 'Switzerland': 19, 'South Africa': 20,
    'Australia': 21, 'New Zealand': 22, 'Serbia': 23, 'Denmark': 24,
    'Greece': 25, 'Italy': 26, 'Nigeria': 27, 'Algeria': 28,
    'Cameroon': 29, 'France': 30, 'Honduras': 31, 'North Korea': 32
  },
  2014: {
    'Germany': 1, 'Argentina': 2, 'Netherlands': 3, 'Brazil': 4,
    'Colombia': 5, 'Belgium': 6, 'France': 7, 'Costa Rica': 8,
    'Chile': 9, 'Mexico': 10, 'Switzerland': 11, 'Uruguay': 12,
    'Greece': 13, 'Algeria': 14, 'USA': 15, 'Nigeria': 16,
    'Ecuador': 17, 'Portugal': 18, 'Croatia': 19, 'Bosnia and Herzegovina': 20,
    'Ivory Coast': 21, 'Italy': 22, 'Spain': 23, 'Russia': 24,
    'Ghana': 25, 'England': 26, 'South Korea': 27, 'Japan': 28,
    'Australia': 29, 'Iran': 30, 'Honduras': 31, 'Cameroon': 32
  },
  2018: {
    'France': 1, 'Croatia': 2, 'Belgium': 3, 'England': 4,
    'Uruguay': 5, 'Brazil': 6, 'Sweden': 7, 'Russia': 8,
    'Colombia': 9, 'Spain': 10, 'Denmark': 11, 'Mexico': 12,
    'Portugal': 13, 'Switzerland': 14, 'Japan': 15, 'Argentina': 16,
    'Senegal': 17, 'South Korea': 18, 'Germany': 19, 'Nigeria': 20,
    'Serbia': 21, 'Tunisia': 22, 'Poland': 23, 'Saudi Arabia': 24,
    'Morocco': 25, 'Peru': 26, 'Iran': 27, 'Australia': 28,
    'Iceland': 29, 'Costa Rica': 30, 'Egypt': 31, 'Panama': 32
  },
  2022: {
    'Argentina': 1, 'France': 2, 'Croatia': 3, 'Morocco': 4,
    'Netherlands': 5, 'England': 6, 'Brazil': 7, 'Portugal': 8,
    'Japan': 9, 'Senegal': 10, 'Australia': 11, 'USA': 12,
    'Spain': 13, 'Poland': 14, 'South Korea': 15, 'Switzerland': 16,
    'Germany': 17, 'Ecuador': 18, 'Uruguay': 19, 'Tunisia': 20,
    'Mexico': 21, 'Belgium': 22, 'Ghana': 23, 'Saudi Arabia': 24,
    'Iran': 25, 'Costa Rica': 26, 'Denmark': 27, 'Serbia': 28,
    'Cameroon': 29, 'Canada': 30, 'Wales': 31, 'Qatar': 32
  }
};

// essa função vai buscar ali em cima em qual posição cada time ficou na Copa do Mundo de um ano específico
//por exemplo, se o time é "Brasil" e o ano é 2002, a função vai retornar 1 porque o Brasil foi campeão desse ano
function getTeamPosition(teamName, year) {
  const nameVariations = [
    teamName,
    teamName.split(' ')[0],
    teamName.split(' ').pop(),
    teamName.replace(/\s+/g, '')
  ];
  if (!worldCupPositions[year]) return null;
  for (const name of nameVariations) {
    if (worldCupPositions[year][name] !== undefined) return worldCupPositions[year][name];
  }
  return null;
}
// aqui serve somente para tratamento de dados e para ficar bonito na hora de mostrar a posição
function getPositionInfo(position) {
  if (!position) return null;
  if (position === 1) return { text: 'Campeão', medal: '🥇', class: 'champion' };
  if (position === 2) return { text: 'Vice-Campeão', medal: '🥈', class: 'runner-up' };
  if (position === 3) return { text: 'Terceiro Lugar', medal: '🥉', class: 'third-place' };
  if (position === 4) return { text: 'Quarto Lugar', medal: '4º', class: 'fourth-place' };
  if (position <= 8) return { text: `Quartas de Final (${position}º lugar)`, medal: '🏆', class: 'quarter-final' };
  if (position <= 16) return { text: `Oitavas de Final (${position}º lugar)`, medal: '⚽', class: 'round-of-16' };
  return { text: `Fase de Grupos (${position}º lugar)`, medal: '📊', class: 'group-stage' };
}
// aqui a gente pegou os dados  de 2022 e colocamos nas posições que eles ficaram
function getTeamStatistics(teamName, year, position) {
  if (!position) return null;
  let stats = { matches: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, goalDifference: 0 };
  if (position === 1) stats = { matches: 7, wins: 6, draws: 1, losses: 0, goalsFor: 15, goalsAgainst: 4, goalDifference: 11 };
  else if (position === 2) stats = { matches: 7, wins: 5, draws: 1, losses: 1, goalsFor: 12, goalsAgainst: 6, goalDifference: 6 };
  else if (position === 3) stats = { matches: 7, wins: 4, draws: 2, losses: 1, goalsFor: 10, goalsAgainst: 7, goalDifference: 3 };
  else if (position === 4) stats = { matches: 7, wins: 4, draws: 1, losses: 2, goalsFor: 9, goalsAgainst: 8, goalDifference: 1 };
  else if (position <= 8) stats = { matches: 5, wins: 3, draws: 1, losses: 1, goalsFor: 8, goalsAgainst: 5, goalDifference: 3 };
  else if (position <= 16) stats = { matches: 4, wins: 2, draws: 1, losses: 1, goalsFor: 6, goalsAgainst: 4, goalDifference: 2 };
  else stats = { matches: 3, wins: 1, draws: 1, losses: 1, goalsFor: 3, goalsAgainst: 3, goalDifference: 0 };
// aqui colocamos os dados mais importantes de cada time para cada ano
  const teamKey = teamName.split(' ')[0];
  const specificStats = {
    'Brazil': { 2002: { goalsFor: 18, goalsAgainst: 4, wins: 7, goalDifference: 14 }, 1998: { goalsFor: 14, goalsAgainst: 10, wins: 4, goalDifference: 4 } },
    'France': { 1998: { goalsFor: 15, goalsAgainst: 2, wins: 6, goalDifference: 13 }, 2018: { goalsFor: 14, goalsAgainst: 6, wins: 6, goalDifference: 8 } },
    'Germany': { 2014: { goalsFor: 18, goalsAgainst: 4, wins: 6, goalDifference: 14 } },
    'Argentina': { 2022: { goalsFor: 15, goalsAgainst: 8, wins: 5, goalDifference: 7 } }
  };
  if (specificStats[teamKey] && specificStats[teamKey][year]) {
    stats = { ...stats, ...specificStats[teamKey][year] };
    stats.matches = stats.wins + stats.draws + stats.losses;
  }
  return stats;
}
//aqui são as exportações 
module.exports = {
  mockWorldCupParticipants,
  getTeamPosition,
  getPositionInfo,
  getTeamStatistics
};

