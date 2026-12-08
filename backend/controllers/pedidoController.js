const Pedido = require('../models/Pedido')
const Producto = require('../models/Producto')
const mongoose = require('mongoose')

const crear = async (req, res) => {
    const { items } = req.body

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            mensaje: 'El carrito esta vacio'
        })
    }

    const sesion = await mongoose.startSession()

    try {
        let pedido

        await sesion.withTransaction(async () => {
            let total = 0
            const productosPedido = []

            for (const item of items) {
                const cantidad = item.cantidad

                if (!mongoose.isValidObjectId(item.producto) ||
                    !Number.isInteger(cantidad) || cantidad < 1) {
                    throw new Error('Producto o cantidad incorrecta')
                }

                const producto = await Producto.findById(
                    item.producto
                ).session(sesion)

                if (!producto) {
                    throw new Error('Producto no encontrado')
                }

                if (producto.stock < cantidad) {
                    throw new Error('Stock insuficiente: ' + producto.nombre)
                }

                productosPedido.push({
                    producto: producto._id,
                    nombre: producto.nombre,
                    precio: producto.precio,
                    cantidad
                })

                total += producto.precio * cantidad

                producto.stock -= cantidad
                await producto.save({ session: sesion })
            }

            const resultado = await Pedido.create([{
                usuario: req.usuario.id,
                items: productosPedido,
                total,
                estado: 'pendiente'
            }], { session: sesion })

            pedido = resultado[0]
        })

        res.status(201).json(pedido)

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        })
    } finally {
        await sesion.endSession()
    }
}

const misPedidos = async (req, res) => {
    try {
        const pedidos = await Pedido.find({
            usuario: req.usuario.id
        }).sort({ fecha: -1 })

        res.json(pedidos)

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar pedidos'
        })
    }
}

const listar = async (req, res) => {
    try {
        const pedidos = await Pedido.find()
            .populate('usuario', 'nombre email')
            .sort({ fecha: -1 })

        res.json(pedidos)

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar pedidos'
        })
    }
}

const cambiarEstado = async (req, res) => {
    try {
        const { estado } = req.body

        if (!['pendiente', 'enviado', 'entregado'].includes(estado)) {
            return res.status(400).json({
                mensaje: 'Estado incorrecto'
            })
        }

        const pedido = await Pedido.findByIdAndUpdate(
            req.params.id,
            { estado },
            { new: true, runValidators: true }
        )

        if (!pedido) {
            return res.status(404).json({
                mensaje: 'Pedido no encontrado'
            })
        }

        res.json(pedido)

    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar pedido'
        })
    }
}

module.exports = {
    crear,
    misPedidos,
    listar,
    cambiarEstado
}