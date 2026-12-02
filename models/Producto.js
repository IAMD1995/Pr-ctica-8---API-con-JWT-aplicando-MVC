const mongoose = require('mongoose')

// Esquema de un producto de la tienda
const productoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    precio: {
      type: Number,
      required: true,
      min: 0
    },
    descripcion: {
      type: String,
      default: ''
    },
    stock: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Producto', productoSchema)
