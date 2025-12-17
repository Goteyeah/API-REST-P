const express = require('express');
const morgan = require('morgan');
const favicon = require('serve-favicon');
const sequelize = require('./src/db/sequelize');
const cors = require('cors'); // cela empeche l'ereur NEWTWORK CONNECTION dans le frontend quand jenvoie l'image


const app = express();
const port = 3000;

app.use(favicon(`${__dirname}/ico8.ico`)) // ce sont les middlewares
   .use(morgan('dev'))
   .use(express.json())
   .use(cors())// cela empeche l'ereur NEWTWORK CONNECTION dans le frontend quand jenvoie l'image
   .use('/upload', express.static('upload')) // expose le dossier upload de mon serveur ( on peut acceder aux fichier via le frontend)

sequelize.initDb();
// les point de terminaisons express ( endpoint)
require('./src/routes/findAllPokemons.js')(app);
require('./src/routes/findPokemonByPk.js')(app);
require('./src/routes/createPokemon.js')(app);
require('./src/routes/updatePokemon.js')(app);
require('./src/routes/deletePokemon.js')(app);
require('./src/routes/login.js')(app);
require('./src/routes/uploadImg.js')(app); // route ( endpoint ) pour uploader une image


app.use(({res}) =>{
const message =  "Impossible daccéder à la ressource demandée, essayez avec "
res.status(404).json({message: message});

})

app.listen( port, () => console.log(`Notre application Node est démarrée sur http://localhost:${port}`));