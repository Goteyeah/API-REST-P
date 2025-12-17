const express = require('express');
let pokemons = require('./src/db/mock-pokemon.js');
const {succes, getUniqueId} = require('./helper.js');
const  morgan  = require('morgan');
const favico = require('serve-favicon')
const { Sequelize, DataTypes } = require('sequelize');
const PokemonModel = require('./src/models/pokemon.js')





const App = express();
const port = 3000;

const sequelize = new Sequelize(
    'pokedex',
    'root',
    '',
{
    host: 'localhost',
    dialect: 'mysql',
    dialectOptions: {
        timezone: 'Etc/GMT-2'
    },
    loggin: false
    
});

sequelize.authenticate()
.then(_=> console.log('La connexion à la bdd à bien été établie'))
.catch(error => console.log('Connecton impossible à la BDD'))

const Pokemon = PokemonModel(sequelize, DataTypes);

    sequelize.sync({force: true})
    .then(_ =>{
        console.log(`la base de donnée pokedex a bien été synchronisée ligne17)`);

    pokemons.map(pokemon => { 
        Pokemon.create({
        name: pokemon.name,
        hp: pokemon.hp,
        cp: pokemon.cp,
        picture: pokemon.picture,
        types: pokemon.types.join()

    }).then(bulbizarre => console.log(bulbizarre.toJSON()));
});
    });

 // utilisation de middleware
App.use(morgan('dev'))
.use(favico(`${__dirname}/ico8.ico`)) // middlaware aussi, met le petit icone en haut a gauche de la fenetre du navigateur
.use(express.json())

// App.use(({res}) => {
//     const message = `Impossible de trouver la ressource demandée cest con ! essaie une autre page`
//     res.status(404).json({message: message});
// });
 // utilisation de middleware  (fin)

App.get('/', (req,res) => res.send('Hello express 2 youpi cest en live grace a nodemon')); // c'est une route

App.get('/api/pokemons/:id', (req,res) => { 
    const id = parseInt(req.params.id);
    const pokemon = pokemons.find(pokemon => pokemon.id === id);
    const message = 'un pokemon à bien été trouvé' ;
    res.json(succes(message,pokemon));
    // res.send(`hello vous avez demandé le pokemon n°= ${pokemon.name} !`)
}); 



App.get('/api/pokemons', (req,res)=>{
    const nombrePokemons = pokemons.length ;
    // res.send(`nombre de pokemon ${nombrePokemons}`)
    let message = "ok liste de tous les pokemon";
    res.json(succes(message,pokemons)); // retourne le fichier JSON entierement

})

App.post('/api/pokemons', (req, res) => {
const id=getUniqueId(pokemons);
const pokemonCreated = {...req.body, ...{id:id, created: new Date()}}
pokemons.push(pokemonCreated);
const message = `Le pokemon ${pokemonCreated.name} a bien FABRIQUé`
res.json(succes(message, pokemonCreated))
});

App.put('/api/pokemons/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const pokemonUpdated = {...req.body, id: id};
    pokemons = pokemons.map(pokemon=>{
    return pokemon.id === id ? pokemonUpdated : pokemon;})
    const message = `le pokemon ${pokemonUpdated.name} à bien été modifié;`
    res.json(succes(message, pokemonUpdated));
});

App.delete('/api/pokemons/:id', (req, res ) => {
    const id = parseInt(req.params.id);
    const pokemonDeleted = pokemons.find(pokemon => pokemon.id === id);
    pokemons = pokemons.filter(pokemon => pokemon.id !== id);
    const message = `Le pokemon ${pokemonDeleted.name} à bien été supprimé`
    res.json(succes(message, pokemonDeleted));
})

//uploader une image sur le server


//route futur avec nom explicite



App.listen( port, () => console.log("Notre application node est démarée sur http://localhost:3000"));