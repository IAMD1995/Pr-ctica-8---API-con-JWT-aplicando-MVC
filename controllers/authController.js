const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - registra un usuario nuevo
const registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body

    // Los tres campos son obligatorios
    if (!nombre || !email || !password) {
      return res.status(400).json({ mensaje: 'Nombre, email y password son obligatorios' })
    }

    // No se permite repetir el correo
    const existe = await Usuario.findOne({ email })
    if (existe) {
      return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
    }

    // La contrasena se guarda encriptada, nunca en texto plano
    const passwordEncriptado = await bcrypt.hash(password, 10)

    const usuario = await Usuario.create({
      nombre,
      email,
      password: passwordEncriptado
    })

    // Se responde sin la contrasena
    res.status(201).json({
      mensaje: 'Usuario registrado',
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al registrar el usuario' })
  }
}

// POST /auth/login - valida las credenciales y devuelve un token
const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Email y password son obligatorios' })
    }

    const usuario = await Usuario.findOne({ email })

    // Mismo mensaje si el correo no existe o si la contrasena es incorrecta
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    const passwordCorrecto = await bcrypt.compare(password, usuario.password)
    if (!passwordCorrecto) {
      return res.status(401).json({ mensaje: 'Credenciales invalidas' })
    }

    // Token firmado con la clave del .env, valido por 1 hora
    const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, {
      expiresIn: '1h'
    })

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email
      }
    })
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al iniciar sesion' })
  }
}

module.exports = { registro, login }
