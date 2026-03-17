const mongoose = require('mongoose');

const conectarDB = async () => {
    try {
        const dbUri = process.env.DB_MONGO
        if(!dbUri){
            throw new Error('La variable de entorno DB_MONGO no está definida');
        }
        await mongoose.connect(dbUri,{})
        console.log("conectada a mi base de datos")
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error);
        process.exit(1)
    }
}

module.exports = conectarDB