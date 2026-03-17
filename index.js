require('dotenv').config();
const conectarDB = require('./config/db');

const app = require('./app')

const port = 3000


async function start(){
    await conectarDB()
    app.listen(port, () =>{
    console.log('Servidor escuchando en el puerto ' + port)
})
}


start()

