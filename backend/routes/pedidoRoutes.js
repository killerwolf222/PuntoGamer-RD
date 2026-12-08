const express = require('express')
const router = express.Router()

const {
    crear,
    misPedidos,
    listar,
    cambiarEstado
} = require('../controllers/pedidoController')

const {
    verificarToken,
    soloAdmin,
    soloCliente
} = require('../middlewares/auth')

router.post('/', verificarToken, soloCliente, crear)

router.get('/mis-pedidos', verificarToken, soloCliente, misPedidos)

router.get('/', verificarToken, soloAdmin, listar)

router.put('/:id/estado', verificarToken, soloAdmin, cambiarEstado)

module.exports = router