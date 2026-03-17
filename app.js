require('dotenv').config();
const express = require('express');
const router = require('./routes/nota')
const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./swagger')
const cors = require('cors');
const app = express();


app.use(cors())

app.use(express.json()) //middleware



app.use('/api', router)

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec))

app.get('/', (req, res) => {
    res.send('Hola! Bienvenido al servidor con express')
})


module.exports = app