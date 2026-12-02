const jwt = require('jsonwebtoken')

// Verifica que la peticion traiga un token JWT valido
const verificarToken = (req, res, next) => {
  const encabezado = req.headers.authorization

  // Debe existir y tener el formato: Bearer <token>
  if (!encabezado || !encabezado.startsWith('Bearer ')) {
    return res.status(401).json({ mensaje: 'Token no proporcionado' })
  }

  const token = encabezado.split(' ')[1]

  try {
    // Si el token es invalido o expiro, jwt.verify lanza un error
    const datos = jwt.verify(token, process.env.JWT_SECRET)
    req.usuario = datos
    next()
  } catch (error) {
    res.status(401).json({ mensaje: 'Token invalido o expirado' })
  }
}

module.exports = verificarToken
