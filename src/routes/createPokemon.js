const { ValidationError,UniqueConstraintError } = require('sequelize');
const { Pokemon } = require('../db/sequelize');
const authorizedfields = ['name','hp','cp','types','picture'];

module.exports = (app) => {
    app.post('/api/pokemons', (req, res) => {

         for (const field in req.body) {
                    if(!authorizedfields.includes(field)){
                        const message = `LA propriété ${field} n'est pas modifiable ( create pokemon validation metier)`;
                        return res.status(400).json({message})
                    }
                }

        Pokemon.create(req.body)
            .then(result => {

               const pokemon = result.get({plain: true});
               delete pokemon.types_string;
                
                if(result === null){
                    const message = "le pokemon demandé nexiste pas erreur 404";
                    return res.status(404).json({message});
                }
                
                const message = `Le pokémon ${req.body.name} a bien été crée.`;
                res.json({message: message, data: pokemon});
            })
            .catch(error =>{
                if (error instanceof ValidationError){
                    return res.status(400).json({message: error.message, data:error});
                }
                if(error instanceof UniqueConstraintError){
                    return res.status(400).json({message: error.message, data: error});
                }
                const message = "Erreur 500 le pokemeon n'a pas pu être ajouté"
                res.status(500).json({message: message, data: error})
            });
    });
}