
const mongoose =  require('mongoose');

const NotaSchema = mongoose.Schema({
    fecha:{
        type:Date,
        default: Date.now
    },
    titulo:{
        type:String,
        required: true
    },
    descripcion :{
        type:String,
        required: true
    }
})

module.exports = mongoose.model('Nota', NotaSchema)