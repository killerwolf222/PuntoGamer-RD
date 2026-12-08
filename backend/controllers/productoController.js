const Producto = require('../models/Producto')

const listar = async (req, res) => {
    try {
        const { buscar, categoria } = req.query
        const filtro = {}

        if (buscar) {
            filtro.nombre = { $regex: buscar, $options: 'i' }
        }

        if (categoria) {
            filtro.categoria = categoria
        }

        const productos = await Producto.find(filtro)
        res.json(productos)

    } catch (error) {
        res.status(500).json({ mensaje: 'Error al listar productos' })
    }
}

const detalle = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json(producto)

    } catch (error) {
        res.status(400).json({ mensaje: 'ID no valido' })
    }
}

const crear = async (req, res) => {
    try {
        const { nombre, descripcion, precio, categoria, stock, imagen } = req.body

        const producto = await Producto.create({
            nombre,
            descripcion,
            precio,
            categoria,
            stock,
            imagen
        })

        res.status(201).json(producto)

    } catch (error) {
        res.status(400).json({ mensaje: 'Datos del producto incorrectos' })
    }
}

const editar = async (req, res) => {
    try {
        const { nombre, descripcion, precio, categoria, stock, imagen } = req.body

        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio, categoria, stock, imagen },
            { new: true, runValidators: true }
        )

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json(producto)

    } catch (error) {
        res.status(400).json({ mensaje: 'Error al editar producto' })
    }
}

const eliminar = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.json({ mensaje: 'Producto eliminado' })

    } catch (error) {
        res.status(400).json({ mensaje: 'Error al eliminar producto' })
    }
}

module.exports = { listar, detalle, crear, editar, eliminar }