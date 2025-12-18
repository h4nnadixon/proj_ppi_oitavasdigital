const express = require('express');
const router = express.Router();

// trazemos o controlador que tem as funções que realmente buscam os dados
const controller = require('../controllers/worldcup.controller');

// definimos as "portas de entrada" da nossa api, que são as rotas que o sistema vai usar do backend
router.get('/editions', controller.getEditions);
router.get('/teams/:year', controller.getTeamsByYear);
router.get('/team/:id/:year', controller.getTeamDetails);
router.get('/team/:id', controller.getTeamDetails);
router.get('/player/:id/:year', controller.getPlayerDetails);
router.get('/player/:id', controller.getPlayerDetails);

module.exports = router;
