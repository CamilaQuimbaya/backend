const { desc } = require('framer-motion/client');
const { version } = require('mongoose');
const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info:{
            title:'API Notas',
            version:'1.0.0',
            description:'API para gestionar notas'
        },
        servers:[
            {
                url:'http://localhost:3000'
            }
        ]
    },
    apis:['./routes/*.js']
}

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;