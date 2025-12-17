const { Pokemon } = require('../db/sequelize');

module.exports = (app) => {
    app.get('/api/pokemons/:id', (req, res) => {
        Pokemon.findByPk(req.params.id)
         //promesse
        .then(result => {
            if ( result === null ){
                const message = "le pokemon nexiste pas erreur 404";
                return res.status(404).json({message: message})
            }
            const pokemon = result.get({plain: true})
            delete_pokemon.types_string;
            const message = 'Un pokemon à bien été trouvé par findByPk dans le module findpokemonbypk';
            res.json({message: message, data: pokemon});
        })
         //promesse
        .catch(error => {
            const message ="Erreur 500, le pokemon n'a pas pu être récupéré";
            res.status(500).json({message: message, data: error})
        });
    });
}