// Dados mockados de jogadores famosos por seleção e ano
const mockPlayers = {
  'Brazil': {
    1998: ['Taffarel', 'Aldair', 'Júnior Baiano', 'Roberto Carlos', 'Dunga', 'César Sampaio', 'Rivaldo', 'Ronaldo', 'Bebeto', 'Edmundo', 'Denílson'],
    2002: ['Marcos', 'Lúcio', 'Roque Júnior', 'Edmílson', 'Gilberto Silva', 'Kléber', 'Ronaldinho', 'Ronaldo', 'Rivaldo', 'Denílson', 'Luizão'],
    2006: ['Dida', 'Lúcio', 'Juan', 'Roberto Carlos', 'Emerson', 'Zé Roberto', 'Kaká', 'Ronaldo', 'Ronaldinho', 'Adriano', 'Robinho'],
    2010: ['Júlio César', 'Lúcio', 'Juan', 'Maicon', 'Gilberto Silva', 'Felipe Melo', 'Kaká', 'Luís Fabiano', 'Robinho', 'Nilmar', 'Grafite'],
    2014: ['Júlio César', 'Thiago Silva', 'David Luiz', 'Marcelo', 'Luiz Gustavo', 'Fernandinho', 'Oscar', 'Neymar', 'Fred', 'Hulk', 'Jô'],
    2018: ['Alisson', 'Thiago Silva', 'Miranda', 'Marcelo', 'Casemiro', 'Paulinho', 'Coutinho', 'Neymar', 'Gabriel Jesus', 'Willian', 'Firmino'],
    2022: ['Alisson', 'Marquinhos', 'Thiago Silva', 'Danilo', 'Casemiro', 'Paquetá', 'Bruno Guimarães', 'Neymar', 'Richarlison', 'Vinícius Jr', 'Raphinha'],
    2026: ['Alisson', 'Marquinhos', 'Gabriel Magalhães', 'Éder Militão', 'André', 'Bruno Guimarães', 'Paquetá', 'Vinícius Jr', 'Rodrygo', 'Endrick', 'Estêvão']
  },
  'Argentina': {
    1998: ['Roa', 'Ayala', 'Sensini', 'Zanetti', 'Simeone', 'Verón', 'Ortega', 'Batistuta', 'Claudio López', 'Crespo', 'Balbo'],
    2002: ['Cavallero', 'Ayala', 'Samuel', 'Pochettino', 'Simeone', 'Verón', 'Aimar', 'Batistuta', 'Crespo', 'Claudio López', 'Caniggia'],
    2006: ['Abbondanzieri', 'Ayala', 'Heinze', 'Sorín', 'Mascherano', 'Riquelme', 'Lucho González', 'Crespo', 'Saviola', 'Tevez', 'Messi'],
    2010: ['Romero', 'Demichelis', 'Samuel', 'Heinze', 'Mascherano', 'Verón', 'Di María', 'Messi', 'Higuaín', 'Tevez', 'Agüero'],
    2014: ['Romero', 'Garay', 'Demichelis', 'Zabaleta', 'Mascherano', 'Biglia', 'Di María', 'Messi', 'Higuaín', 'Agüero', 'Lavezzi'],
    2018: ['Armani', 'Otamendi', 'Mercado', 'Tagliafico', 'Mascherano', 'Banega', 'Enzo Pérez', 'Messi', 'Agüero', 'Di María', 'Dybala'],
    2022: ['Dibu Martínez', 'Otamendi', 'Romero', 'Lisandro Martínez', 'De Paul', 'Enzo Fernández', 'Mac Allister', 'Messi', 'Julián Álvarez', 'Di María', 'Lautaro Martínez'],
    2026: ['Dibu Martínez', 'Romero', 'Lisandro Martínez', 'Molina', 'Enzo Fernández', 'Mac Allister', 'De Paul', 'Messi', 'Julián Álvarez', 'Lautaro Martínez', 'Garnacho']
  },
  'France': {
    1998: ['Barthez', 'Blanc', 'Desailly', 'Thuram', 'Deschamps', 'Petit', 'Zidane', 'Henry', 'Djorkaeff', 'Guivarc\'h', 'Trezeguet'],
    2002: ['Barthez', 'Desailly', 'Leboeuf', 'Thuram', 'Vieira', 'Petit', 'Zidane', 'Henry', 'Trezeguet', 'Wiltord', 'Dugarry'],
    2006: ['Barthez', 'Thuram', 'Gallas', 'Abidal', 'Vieira', 'Makelele', 'Zidane', 'Henry', 'Ribéry', 'Wiltord', 'Trezeguet'],
    2010: ['Lloris', 'Gallas', 'Abidal', 'Evra', 'Toulalan', 'Malouda', 'Gourcuff', 'Henry', 'Anelka', 'Ribéry', 'Govou'],
    2014: ['Lloris', 'Varane', 'Sakho', 'Evra', 'Cabaye', 'Matuidi', 'Pogba', 'Benzema', 'Griezmann', 'Giroud', 'Valbuena'],
    2018: ['Lloris', 'Varane', 'Umtiti', 'Lucas Hernández', 'Kanté', 'Pogba', 'Matuidi', 'Mbappé', 'Griezmann', 'Giroud', 'Dembélé'],
    2022: ['Lloris', 'Varane', 'Upamecano', 'Theo Hernández', 'Tchouaméni', 'Rabiot', 'Griezmann', 'Mbappé', 'Giroud', 'Dembélé', 'Kolo Muani'],
    2026: ['Maignan', 'Saliba', 'Konaté', 'Theo Hernández', 'Tchouaméni', 'Camavinga', 'Zaire-Emery', 'Mbappé', 'Barcola', 'Ousmane Dembélé', 'Marcus Thuram']
  },
  'Germany': {
    1998: ['Köpke', 'Wörns', 'Kohler', 'Babbel', 'Matthäus', 'Hässler', 'Möller', 'Bierhoff', 'Klinsmann', 'Kirsten', 'Marschall'],
    2002: ['Kahn', 'Linke', 'Metzelder', 'Nowotny', 'Ballack', 'Frings', 'Hamann', 'Klose', 'Neuville', 'Bierhoff', 'Jancker'],
    2006: ['Lehmann', 'Mertesacker', 'Metzelder', 'Lahm', 'Ballack', 'Frings', 'Schweinsteiger', 'Klose', 'Podolski', 'Neuville', 'Asamoah'],
    2010: ['Neuer', 'Mertesacker', 'Friedrich', 'Lahm', 'Khedira', 'Schweinsteiger', 'Özil', 'Klose', 'Müller', 'Podolski', 'Gómez'],
    2014: ['Neuer', 'Hummels', 'Boateng', 'Howedes', 'Schweinsteiger', 'Khedira', 'Kroos', 'Müller', 'Klose', 'Özil', 'Götze'],
    2018: ['Neuer', 'Hummels', 'Boateng', 'Kimmich', 'Kroos', 'Khedira', 'Goretzka', 'Müller', 'Werner', 'Reus', 'Gómez'],
    2022: ['Neuer', 'Rüdiger', 'Süle', 'Schlotterbeck', 'Kimmich', 'Gündoğan', 'Goretzka', 'Müller', 'Havertz', 'Musiala', 'Sané'],
    2026: ['Ter Stegen', 'Rüdiger', 'Schlotterbeck', 'Tah', 'Pavlovic', 'Kimmich', 'Musiala', 'Wirtz', 'Havertz', 'Fullkrug', 'Sané']
  },
  'Spain': {
    1998: ['Zubizarreta', 'Hierro', 'Nadal', 'Alkorta', 'Guardiola', 'Luis Enrique', 'Valerón', 'Raúl', 'Morientes', 'Kiko', 'Alfonso'],
    2002: ['Casillas', 'Hierro', 'Puyol', 'Nadal', 'Baraja', 'Valerón', 'Luis Enrique', 'Raúl', 'Morientes', 'Tristán', 'Luque'],
    2006: ['Casillas', 'Puyol', 'Pablo', 'Ramos', 'Xavi', 'Alonso', 'Fábregas', 'Raúl', 'Torres', 'Villa', 'Luis García'],
    2010: ['Casillas', 'Piqué', 'Puyol', 'Ramos', 'Busquets', 'Xavi', 'Iniesta', 'Villa', 'Torres', 'Pedro', 'Llorente'],
    2014: ['Casillas', 'Piqué', 'Ramos', 'Alba', 'Busquets', 'Xavi', 'Alonso', 'Diego Costa', 'Iniesta', 'Silva', 'Torres'],
    2018: ['De Gea', 'Piqué', 'Ramos', 'Alba', 'Busquets', 'Koke', 'Isco', 'Diego Costa', 'Iniesta', 'Silva', 'Asensio'],
    2022: ['Unai Simón', 'Laporte', 'Rodri', 'Jordi Alba', 'Busquets', 'Pedri', 'Gavi', 'Morata', 'Ferran Torres', 'Dani Olmo', 'Marco Asensio'],
    2026: ['Unai Simón', 'Le Normand', 'Laporte', 'Cucurella', 'Rodri', 'Pedri', 'Fabian Ruiz', 'Lamine Yamal', 'Nico Williams', 'Morata', 'Dani Olmo']
  },
  'Mexico': {
    1998: ['Jorge Campos', 'Claudio Suárez', 'Duilio Davino', 'Joel Sánchez', 'Alberto García Aspe', 'Pável Pardo', 'Marcelino Bernal', 'Luis Hernández', 'Cuauhtémoc Blanco', 'Francisco Palencia', 'Ricardo Peláez'],
    2002: ['Oscar Pérez', 'Rafael Márquez', 'Manuel Vidrio', 'Gerardo Rodríguez', 'Gerardo Torrado', 'Sigifredo Mercado', 'Braulio Luna', 'Jared Borgetti', 'Cuauhtémoc Blanco', 'Francisco Palencia', 'Jesús Arellano'],
    2006: ['Oswaldo Sánchez', 'Rafael Márquez', 'Ricardo Osorio', 'Carlos Salcido', 'Pável Pardo', 'Gerardo Torrado', 'Andrés Guardado', 'Jared Borgetti', 'Guillermo Franco', 'Omar Bravo', 'Francisco Fonseca'],
    2010: ['Oscar Pérez', 'Rafael Márquez', 'Francisco Rodríguez', 'Carlos Salcido', 'Gerardo Torrado', 'Efraín Juárez', 'Andrés Guardado', 'Javier Hernández', 'Carlos Vela', 'Giovani dos Santos', 'Cuauhtémoc Blanco'],
    2014: ['Guillermo Ochoa', 'Rafael Márquez', 'Héctor Moreno', 'Paul Aguilar', 'Héctor Herrera', 'Andrés Guardado', 'José Juan Vázquez', 'Oribe Peralta', 'Giovani dos Santos', 'Javier Hernández', 'Raúl Jiménez'],
    2018: ['Guillermo Ochoa', 'Héctor Moreno', 'Hugo Ayala', 'Jesús Gallardo', 'Héctor Herrera', 'Andrés Guardado', 'Miguel Layún', 'Hirving Lozano', 'Carlos Vela', 'Javier Hernández', 'Raúl Jiménez'],
    2022: ['Guillermo Ochoa', 'César Montes', 'Héctor Moreno', 'Jesús Gallardo', 'Edson Álvarez', 'Héctor Herrera', 'Luis Chávez', 'Hirving Lozano', 'Alexis Vega', 'Henry Martín', 'Raúl Jiménez'],
    2026: ['Luis Malagón', 'Johan Vásquez', 'César Montes', 'Jorge Sánchez', 'Edson Álvarez', 'Luis Chávez', 'Orbelín Pineda', 'Santiago Giménez', 'Hirving Lozano', 'César Huerta', 'Julián Quiñones']
  },
  'England': {
    1998: ['David Seaman', 'Sol Campbell', 'Tony Adams', 'Gary Neville', 'Paul Ince', 'David Beckham', 'Paul Scholes', 'Alan Shearer', 'Michael Owen', 'Teddy Sheringham', 'Les Ferdinand'],
    2002: ['David Seaman', 'Rio Ferdinand', 'Sol Campbell', 'Ashley Cole', 'David Beckham', 'Paul Scholes', 'Nicky Butt', 'Michael Owen', 'Emile Heskey', 'Robbie Fowler', 'Darius Vassell'],
    2006: ['Paul Robinson', 'Rio Ferdinand', 'John Terry', 'Ashley Cole', 'David Beckham', 'Steven Gerrard', 'Frank Lampard', 'Wayne Rooney', 'Michael Owen', 'Peter Crouch', 'Theo Walcott'],
    2010: ['David James', 'John Terry', 'Jamie Carragher', 'Ashley Cole', 'Steven Gerrard', 'Frank Lampard', 'Gareth Barry', 'Wayne Rooney', 'Jermain Defoe', 'Emile Heskey', 'Peter Crouch'],
    2014: ['Joe Hart', 'Gary Cahill', 'Phil Jagielka', 'Glen Johnson', 'Steven Gerrard', 'Jordan Henderson', 'Adam Lallana', 'Wayne Rooney', 'Daniel Sturridge', 'Danny Welbeck', 'Raheem Sterling'],
    2018: ['Jordan Pickford', 'John Stones', 'Harry Maguire', 'Kyle Walker', 'Jordan Henderson', 'Jesse Lingard', 'Dele Alli', 'Harry Kane', 'Raheem Sterling', 'Marcus Rashford', 'Jamie Vardy'],
    2022: ['Jordan Pickford', 'John Stones', 'Harry Maguire', 'Luke Shaw', 'Declan Rice', 'Jude Bellingham', 'Jordan Henderson', 'Harry Kane', 'Bukayo Saka', 'Phil Foden', 'Marcus Rashford'],
    2026: ['Jordan Pickford', 'John Stones', 'Levi Colwill', 'Trent Alexander-Arnold', 'Declan Rice', 'Jude Bellingham', 'Cole Palmer', 'Harry Kane', 'Bukayo Saka', 'Phil Foden', 'Ollie Watkins']
  },
  'South Korea': {
    1998: ['Kim Byung-ji', 'Hong Myung-bo', 'Kim Tae-young', 'Lee Min-sung', 'Yoo Sang-chul', 'Kim Do-keun', 'Ha Seok-ju', 'Choi Yong-soo', 'Seo Jung-won', 'Kim Do-hoon', 'Lee Sang-yoon'],
    2002: ['Lee Woon-jae', 'Hong Myung-bo', 'Kim Tae-young', 'Choi Jin-cheul', 'Yoo Sang-chul', 'Park Ji-sung', 'Lee Young-pyo', 'Ahn Jung-hwan', 'Hwang Sun-hong', 'Seol Ki-hyeon', 'Lee Chun-soo'],
    2006: ['Lee Woon-jae', 'Choi Jin-cheul', 'Kim Jin-kyu', 'Lee Young-pyo', 'Park Ji-sung', 'Lee Ho', 'Kim Nam-il', 'Ahn Jung-hwan', 'Lee Chun-soo', 'Park Chu-young', 'Cho Jae-jin'],
    2010: ['Jung Sung-ryong', 'Lee Jung-soo', 'Cho Yong-hyung', 'Lee Young-pyo', 'Park Ji-sung', 'Ki Sung-yueng', 'Kim Jung-woo', 'Park Chu-young', 'Lee Chung-yong', 'Yeom Ki-hun', 'Lee Dong-gook'],
    2014: ['Jung Sung-ryong', 'Kim Young-gwon', 'Hong Jeong-ho', 'Lee Yong', 'Ki Sung-yueng', 'Han Kook-young', 'Koo Ja-cheol', 'Son Heung-min', 'Park Chu-young', 'Lee Keun-ho', 'Kim Shin-wook'],
    2018: ['Jo Hyeon-woo', 'Kim Young-gwon', 'Jang Hyun-soo', 'Lee Yong', 'Ki Sung-yueng', 'Jung Woo-young', 'Lee Jae-sung', 'Son Heung-min', 'Hwang Hee-chan', 'Kim Shin-wook', 'Lee Seung-woo'],
    2022: ['Kim Seung-gyu', 'Kim Min-jae', 'Kim Young-gwon', 'Kim Jin-su', 'Jung Woo-young', 'Hwang In-beom', 'Lee Jae-sung', 'Son Heung-min', 'Cho Gue-sung', 'Hwang Hee-chan', 'Lee Kang-in'],
    2026: ['Jo Hyeon-woo', 'Kim Min-jae', 'Cho Yu-min', 'Seol Young-woo', 'Hwang In-beom', 'Lee Kang-in', 'Paik Seung-ho', 'Son Heung-min', 'Hwang Hee-chan', 'Cho Gue-sung', 'Oh Hyeon-gyu']
  }
};

// Estatísticas e dados reais dos jogadores na Copa de 2022
const playerStats2022 = {
  'Messi': { 
    name: 'Lionel Messi', position: 'Atacante', nationality: 'Argentina', dateOfBirth: '1987-06-24',
    goals: 7, assists: 3, matches: 7, minutes: 690, yellowCards: 1 
  },
  'Mbappé': { 
    name: 'Kylian Mbappé', position: 'Atacante', nationality: 'França', dateOfBirth: '1998-12-20',
    goals: 8, assists: 2, matches: 7, minutes: 597, yellowCards: 0 
  },
  'Neymar': { 
    name: 'Neymar Jr', position: 'Atacante', nationality: 'Brasil', dateOfBirth: '1992-02-05',
    goals: 2, assists: 1, matches: 3, minutes: 281, yellowCards: 0 
  },
  'Richarlison': { 
    name: 'Richarlison', position: 'Atacante', nationality: 'Brasil', dateOfBirth: '1997-05-10',
    goals: 3, assists: 0, matches: 4, minutes: 326, yellowCards: 0 
  },
  'Vinícius Jr': { 
    name: 'Vinícius Júnior', position: 'Atacante', nationality: 'Brasil', dateOfBirth: '2000-07-12',
    goals: 1, assists: 2, matches: 4, minutes: 301, yellowCards: 0 
  },
  'Gonçalo Ramos': { 
    name: 'Gonçalo Ramos', position: 'Atacante', nationality: 'Portugal', dateOfBirth: '2001-06-20',
    goals: 3, assists: 1, matches: 4, minutes: 153, yellowCards: 0 
  }
};
// essa função vai buscar ali em cima qual é a escalação de cada time para um ano específico
// por exemplo, se o time é Brasil e o ano é 2002, a função vai retornar o array de jogadores que foi escalado para aquele ano
function getMockPlayers(teamName, year) {
  const nameVariations = [
    teamName,
    teamName.split(' ')[0],
    teamName.split(' ').pop(),
    teamName.replace(/\s+/g, '')
  ];
  let players = null;
  for (const name of nameVariations) {
    if (mockPlayers[name] && mockPlayers[name][year]) {
      players = mockPlayers[name][year];
      break;
    }
  }
  //fizemos isso aqui só para quando não for encontrado um jogador especifico da lista ali em cima, ele ter uma posição
  if (!players) {
    return Array.from({ length: 11 }, (_, i) => ({
      id: 10000 + i,
      name: `Jogador ${i + 1}`,
      position: ['Goleiro', 'Zagueiro', 'Zagueiro', 'Zagueiro', 'Zagueiro', 'Meio-Campo', 'Meio-Campo', 'Atacante', 'Atacante'][i]
    }));
  }
  return players.map((name, i) => ({
    id: 10000 + i,
    name: name,
    position: i < 1 ? 'Goleiro' : i < 4 ? 'Zagueiro' : i < 7 ? 'Meio-Campo' : 'Atacante',
    stats: year === 2022 ? (playerStats2022[name] || null) : null
  }));
}
//aqui são as exportações
module.exports = {
  getMockPlayers,
  playerStats2022
};
