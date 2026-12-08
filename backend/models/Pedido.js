const mongoose = require('mongoose')

const pedidoSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    items: [{
        producto: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Producto',
            required: true
        },
        nombre: String,
        precio: Number,
        cantidad: {
            type: Number,
            min: 1,
            validate: Number.isInteger
        }
    }],
    total: {
        type: Number,
        required: true
    },
    estado: {
        type: String,
        enum: ['pendiente', 'enviado', 'entregado'],
        default: 'pendiente'
    },
    fecha: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Pedido', pedidoSchema)