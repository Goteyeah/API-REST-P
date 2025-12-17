const { Pokemon } = require('../db/sequelize');
const {Op} = require('sequelize');

module.exports = (App) => {
    App.get('/api/pokemons', (req, res) => {

        if (req.query.name){
            const name = req.query.name; // paramètre de requête page 3 chapitre requête avancées
            const limit = parseInt(req.query.limit) || 5; //récupère le paramètre de requête limit et le parse en chiffre entier regrde ligne 15
            const offset = parseInt(req.query.offset) || 0; // récupère le paramètre de requête offset on s en sert ligne 17 ( nombre de element par page en frontend )
            if(name.length<2){
                message =`Le terme demandé doit avoir au moins 2 caractères`;
                return res.status(400).json({message: message})
            }
            Pokemon.findAndCountAll({where:
                 {
                    name: {[Op.like]:`%${name}%`}// operateur [Op.like]:`%${name}%` recherche ce qui et contenu dans name dans la bdd
                },
                order: [['name','ASC']],
            limit: limit, // limit à 5 le nb de résultats
            offset: offset
            }) 
        
        // Pokemon.findAll()
         //promesse
             // Début des modifications
            .then(({count, rows})=> {
                const pokemons = rows.map(pokemon => {
                    pokemon = pokemon.get({ plain: true});
                    delete pokemon.types_string;
                    return pokemon;
                });
                const message = `Il y a ${pokemons.length} qui correspondent à ${name}`;
                res.json({message: message, data: pokemons});
            })
        }
        else { Pokemon.findAll({order: [['name','ASC']]})
            .then(result => {
                const pokemons = result.map(pokemon =>{
                    pokemon =pokemon.get({plain: true})
                    delete pokemon.types_string;
                    return pokemon;
                });
                const message = `La liste des pokemons a bien été récupérée`
                res.json({message: message, data: pokemons});
            })
        
        
         //promesse
        .catch(error => {
            const message = "La liste des pokemons n'a pas put être récupérée";// on intercepte les erreur 500 et on le dit dasn le message
            res.status(500).json({message: message, data: error});
        });
        }
    })
}