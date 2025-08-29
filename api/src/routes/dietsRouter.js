const express = require("express");
const dietsRouter = express.Router();

const { filterDiets } = require('./handler/recipeHandler');
const newDiet = require('../controllers/newDiet');

//ruta para obtener las dietas ej: http://localhost:3000/diets
dietsRouter.get('/', filterDiets);
dietsRouter.post('/', newDiet);

module.exports = dietsRouter;