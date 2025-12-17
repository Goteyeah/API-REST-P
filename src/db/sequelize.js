const { Sequelize, DataTypes } = require('sequelize');
const PokemonModel = require('../models/pokemon');
const pokemons = require('./mock-pokemon');
const UserModel = require('../models/user'); // table user , user.js est un model ( une table dans la bdd )
const bcrypt = require('bcrypt');

const sequelize = new Sequelize('pokedex', 'root', '', {
        host: 'localhost',
        dialect: 'mysql',
        dialectOptions: {
            timezone: '+02:00'
        },
        logging: false
    });

sequelize.authenticate()
.then(_ => console.log('La connection à la BDD a bien été établie.'))
.catch(error => console.error(`Impossible de se connecter à la BDD : ${error}`));

const Pokemon = PokemonModel(sequelize, DataTypes);
const User = UserModel(sequelize,DataTypes); //table User

const initDb = () => {
    return sequelize.sync({force: true}).then(_ => {
        pokemons.map(pokemon => { // parcour le tableau dans le mock pokemon et rempli les champs selon le modele pokemon
            Pokemon.create({
                name: pokemon.name,
                hp: pokemon.hp,
                cp: pokemon.cp,
                picture: pokemon.picture,
                types: pokemon.types // grace au getter/setter dans le modèle pokemon.js je n'ai plus beasoin de faire types: pokemon.types.join()
            }).then(pokemon => console.log(pokemon.toJSON()));
            
        });
        bcrypt.hash('toto', 1) // methode du module bcrypt qui crypte/hash le mdpasse
        .then(hash => {
           return User.create({ // pour creer la table User
                username: 'toto',
                password: hash
            })
        })
            .then(user => console.log(user.toJSON))
        console.log('La base de donnée a bien été initialisée.')
    });
}

module.exports = {
    initDb, Pokemon,User //exposer les tables dans l APIREST
}