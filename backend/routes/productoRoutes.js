const express = require('express')
const router = express.Router()

const {
    listar,
    detalle,
    crear,
    editar,
    eliminar
} = require('../controllers/productoController')

const {
    verificarToken,
    soloAdmin
} = require('../middlewares/auth')

router.get('/', listar)
router.get('/:id', detalle)

router.post('/', verificarToken, soloAdmin, crear)
router.put('/:id', verificarToken, soloAdmin, editar)
router.delete('/:id', verificarToken, soloAdmin, eliminar)

module.exports = router