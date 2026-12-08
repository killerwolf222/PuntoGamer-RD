const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    const autorizacion = req.headers.authorization

    if (!autorizacion || !autorizacion.startsWith('Bearer ')) {
        return res.status(401).json({
            mensaje: 'Token requerido'
        })
    }

    try {
        const token = autorizacion.split(' ')[1]

        req.usuario = jwt.verify(token, process.env.JWT_SECRET)

        next()

    } catch (error) {
        res.status(401).json({
            mensaje: 'Token invalido'
        })
    }
}

const soloAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({
            mensaje: 'Acceso no permitido'
        })
    }

    next()
}

const soloCliente = (req, res, next) => {
    if (req.usuario.rol !== 'cliente') {
        return res.status(403).json({
            mensaje: 'Acceso no permitido'
        })
    }

    next()
}

module.exports = { verificarToken, soloAdmin, soloCliente }