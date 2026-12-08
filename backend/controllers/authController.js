const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Completa todos los campos'
            })
        }

        const existe = await Usuario.findOne({ email })

        if (existe) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        const clave = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre,
            email,
            password: clave,
            rol: 'cliente'
        })

        res.status(201).json({
            mensaje: 'Usuario registrado',
            nombre: usuario.nombre,
            email: usuario.email
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'El correo ya esta registrado'
            })
        }

        res.status(500).json({
            mensaje: 'Error al registrar usuario'
        })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Completa todos los campos'
            })
        }

        const usuario = await Usuario.findOne({ email })

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            })
        }

        const correcta = await bcrypt.compare(password, usuario.password)

        if (!correcta) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            })
        }

        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.json({
            mensaje: 'Sesion iniciada',
            token,
            nombre: usuario.nombre,
            rol: usuario.rol
        })

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesion'
        })
    }
}

module.exports = { registro, login }