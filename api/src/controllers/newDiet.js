const { Diets } = require('../db');
const { Op } = require('sequelize');

const newDiet = async (req, res) => {
const { name } = req.body

    try {
    const newDiet = await Diets.create({
        name
    });
   
    await newDiet.addDiet(findDiet);

    const dieta = await Diets.findOne({
        where:{
            name: newDiet.name
        },
    })
    res.status(200).json(dieta)

    } catch (error) {
        res.status(500).json({ error: error.message})
    }


};


module.exports = newDiet;