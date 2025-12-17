const { Pokemon } = require('../db/sequelize');
const { ValidationError, UniqueConstraintError } = require('sequelize');
const authorizedfields = ['name','hp','cp','types','picture'];

module.exports= (app) => {
    app.put('/api/pokemons/:id', (req,res) => {
        const id = req.params.id;
         // Début des modifications page 43 chapitre validation metier
        for(const field in req.body) {
            if(!authorizedfields.includes(field)) {
                const message = `La propriété '${field}' n'ai pas modifiable. Seules les propriétés suivantes le sont : ${authorizedfields}`;
                return res.status(404).json({message});
            }
        }
        // Fin des modifications
        Pokemon.update(req.body, {
            where: {id: id}
        })
        //promesse
        .then(_ => {
            return Pokemon.findByPk(id).then(result => { // approfondir l utilisation des promesses
                if (result === null){
                    const message = "Le pokemon demandé nexiste pas erreur 404";
                    return res.status(404).json({message});
                }
                const pokemon = result.get({plain: true});
                delete pokemon.types_string; // on supprime le champ type_string car on a pas besoin ( p50 validation metier)
                const message = `Le pokemon ${pokemon.name} à bien été modifié.`;
                res.json({message: message, data: pokemon});
            })
           
        })
     .catch(error => {
                if(error instanceof ValidationError){
                    return res.status(400).json({message: error.message, data: error});
                }
                if(error instanceof UniqueConstraintError){
                    return res.status(400).json({message: error.message, data: error});
                }
                const message = 'erreur 500 pokemon na pas pu etre moddifié';
                res.status(500).json({message:message, data: error});
            });
    });
}