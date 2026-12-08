require('dotenv').config()

const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const Producto = require('./models/Producto')
const Usuario = require('./models/Usuario')
const Pedido = require('./models/Pedido')

const productos = [
    {
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse gaming con sensibilidad ajustable',
        precio: 850,
        categoria: 'accesorios',
        stock: 20,
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF57ocdS-eMJe59H8PLiBSk9q4J75BykB3P6EF7WWEalx4oO_HSdbpnBho&s=10'
    },
    {
        nombre: 'Teclado mecanico',
        descripcion: 'Teclado con iluminacion RGB',
        precio: 2300,
        categoria: 'accesorios',
        stock: 15,
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpegALIAcVVauaVRgffjKJtRSuzDoAXSBcpwiT3bZPbsClqms2edeHo-BX&s=10'
    },
    {
        nombre: 'Control para PC',
        descripcion: 'Control compatible con Windows',
        precio: 1800,
        categoria: 'accesorios',
        stock: 12,
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN8RxvbEfyH6TGn1H0tMxBARoIoi2Aenn13aC-j6p-cWwb267uEXgI1PE&s=10'
    },
    {
        nombre: 'Mousepad XL',
        descripcion: 'Alfombrilla grande para escritorio',
        precio: 650,
        categoria: 'accesorios',
        stock: 25,
        imagen: 'https://promart.vteximg.com.br/arquivos/ids/7967404-1000-1000/image-ea99c922bb3240e081ad413efdb964e3.jpg?v=638507007732800000'
    },
    {
        nombre: 'Audifonos gaming',
        descripcion: 'Audifonos con microfono integrado',
        precio: 1500,
        categoria: 'audio',
        stock: 10,
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfXceGZ8aXAY19iKg_nKGLaIjja-j1TazQe_ih25_6LP3cMQT8CWsj1aPG&s=10'
    },
    {
        nombre: 'Microfono USB',
        descripcion: 'Microfono para juegos y transmisiones',
        precio: 2500,
        categoria: 'audio',
        stock: 8,
        imagen: 'https://portatilshoprd.com/wp-content/uploads/2024/09/610Cp3P9KGL._AC_SL1500_-1.jpg'
    }
]

const sembrar = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)

        await Pedido.deleteMany({})
        await Producto.deleteMany({})
        await Usuario.deleteMany({})

        await Producto.insertMany(productos)

        await Usuario.create({
            nombre: 'Administrador',
            email: 'admin@puntogamer.com',
            password: await bcrypt.hash('admin123', 10),
            rol: 'admin'
        })

        await Usuario.create({
            nombre: 'Cliente de prueba',
            email: 'cliente@puntogamer.com',
            password: await bcrypt.hash('cliente123', 10),
            rol: 'cliente'
        })

        console.log('Datos de prueba creados correctamente')

    } catch (error) {
        console.log('Error al crear los datos:', error.message)

    } finally {
        await mongoose.disconnect()
    }
}

sembrar()