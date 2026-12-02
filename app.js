require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const authRoutes = require('./routes/authRoutes')
const productoRoutes = require('./routes/productoRoutes')

const app = express()

// Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json())

// Rutas de la API
app.use('/auth', authRoutes)
app.use('/productos', productoRoutes)

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' })
})

const PORT = process.env.PORT || 3000

// Conecta a MongoDB y luego levanta el servidor
const iniciar = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('Conectado a MongoDB')

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message)
    process.exit(1)
  }
}

iniciar()
