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
        imagen: 'https://placehold.co/400x300?text=Mouse'
    },
    {
        nombre: 'Teclado mecanico',
        descripcion: 'Teclado con iluminacion RGB',
        precio: 2300,
        categoria: 'accesorios',
        stock: 15,
        imagen: 'https://placehold.co/400x300?text=Teclado'
    },
    {
        nombre: 'Control para PC',
        descripcion: 'Control compatible con Windows',
        precio: 1800,
        categoria: 'accesorios',
        stock: 12,
        imagen: 'https://placehold.co/400x300?text=Control'
    },
    {
        nombre: 'Mousepad XL',
        descripcion: 'Alfombrilla grande para escritorio',
        precio: 650,
        categoria: 'accesorios',
        stock: 25,
        imagen: 'https://placehold.co/400x300?text=Mousepad'
    },
    {
        nombre: 'Audifonos gaming',
        descripcion: 'Audifonos con microfono integrado',
        precio: 1500,
        categoria: 'audio',
        stock: 10,
        imagen: 'https://placehold.co/400x300?text=Audifonos'
    },
    {
        nombre: 'Microfono USB',
        descripcion: 'Microfono para juegos y transmisiones',
        precio: 2500,
        categoria: 'audio',
        stock: 8,
        imagen: 'https://placehold.co/400x300?text=Microfono'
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