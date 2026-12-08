require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
const puerto = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/auth', require('./routes/authRoutes'))
app.use('/productos', require('./routes/productoRoutes'))
app.use('/pedidos', require('./routes/pedidoRoutes'))

app.get('/', (req, res) => {
    res.send('API de PuntoGamer RD')
})

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB conectado')

        app.listen(puerto, () => {
            console.log('Servidor corriendo en http://localhost:' + puerto)
        })
    })
    .catch(error => {
        console.log('Error de conexion:', error.message)
    })