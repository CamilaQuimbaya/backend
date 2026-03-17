const Nota = require('../models/Nota');

exports.crearNota = async (req, res) => {
    try {
        let nuevaNota = new Nota(req.body)
        await nuevaNota.save()
        res.send(nuevaNota)
    } catch (error) {
        console.log(error)
        res.status(500).send('Hubo un error')
    }
}

exports.obtenerNotas = async (req,res) => {
    try {
        const todasLasNotas = await Nota.find().sort({fecha: -1})
        res.json(todasLasNotas)
    } catch (error) {
        console.log(error)
        res.status(500).send('Hubo un error en el servidor')
    }
}

exports.actualizarNota = async (req, res) => {
    try {
        const { titulo, descripcion } = req.body
        let notaEncontrada = await Nota.findById(req.params.id)
        if(!notaEncontrada){
            return res.status(404).send('No existe la nota')
        }
        notaEncontrada = await Nota.findByIdAndUpdate(
            {_id: req.params.id},
            {titulo, descripcion},
            {new:true}
        )

        res.json(notaEncontrada)

    } catch (error) {
        console.log(error)
        res.status(500).send('Hubo un error en el servidor')
    }
}


exports.eliminarNota = async (req,res) => {
    try {
        const notaEliminar = await Nota.findById(req.params.id)
        if(!notaEliminar){
            return res.status(404).send('No existe la nota')
        }
        await Nota.findByIdAndDelete(req.params.id)
        res.json({msg: 'Nota eliminada'})
    } catch (error) {
        console.log(error)
        res.status(500).send('Hubo un error en el servidor')
    }
}