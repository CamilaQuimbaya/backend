const request = require("supertest")
const mongoose = require("mongoose")
const { MongoMemoryServer } = require("mongodb-memory-server")

const app = require("../app")
const Nota = require("../models/Nota")
const { desc } = require("framer-motion/client")

jest.setTimeout(30000)

let mongoServer


beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create()
    const uri = mongoServer.getUri()
    await mongoose.connect(uri,{dbName:"test"})
})

afterAll(async () => {
    await mongoose.disconnect()
    if(mongoServer) await mongoServer.stop()
})


beforeEach(async () =>{
    await Nota.deleteMany({})
})


describe("Notas Api", () => {
    describe("POST,crear nota", () => {
            test("POST- debe crear una nota", async () => {
            const nuevaNota = {
                titulo:"Nota de prueba",
                descripcion:"Contenido de la nota de prueba"
            }

            const resp = await request(app)
            .post('/api/notas')
            .send(nuevaNota)
            .expect(200)

            expect(resp.body).toHaveProperty("_id")
            expect(resp.body.titulo).toBe(nuevaNota.titulo)
            expect(resp.body.descripcion).toBe(nuevaNota.descripcion)

            const notaEnDB = await Nota.findById(resp.body._id)
            expect(notaEnDB).not.toBeNull()
        })
        test('POST-Debe fallar si falta el titulo', async () => {
            const resp = await request(app)
            .post('/api/notas')
            .send({descripcion:"Sin titulo"})
            .expect(500)

            expect(resp.text).toBe("Hubo un error")
        })
    })



    //Endpoint de lectura GET

    describe("GET, /api/notas, Leer notas", () => {
        test("GET- Debe obtener todas las notas", async () => {
            await Nota.create([
                {titulo:"Nota 1", descripcion:"Contenido de la nota 1"},
                {titulo:"Nota 2", descripcion:"Contenido de la nota 2"},
                {titulo:"Nota 3", descripcion:"Contenido de la nota 3"}
            ])

            const resp = await request(app)
            .get('/api/notas')
            .expect(200)

            expect(resp.body.length).toBe(3)
            expect(resp.body[0]).toHaveProperty("titulo")
            
        })
    })

    describe("PUT, Actualizar nota", () => {
        test("PUT-Debe actualizar una nota existente", async () => {
            const nota = await Nota.create({
                titulo:"Viejo",
                descripcion:"Contenido viejo"
            })

            const datosActualizados = {
                titulo:"Nuevo",
                descripcion:"Contenido nuevo"
            }

            const resp = await request(app)
            .put(`/api/notas/${nota._id}`)
            .send(datosActualizados)
            .expect(200)

            expect(resp.body.titulo).toBe(datosActualizados.titulo)
            expect(resp.body.descripcion).toBe(datosActualizados.descripcion)})
    })
})