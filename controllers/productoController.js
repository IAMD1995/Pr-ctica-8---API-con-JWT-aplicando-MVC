const Producto = require('../models/Producto')

// GET /productos - lista todos los productos
const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find()
    res.json(productos)
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los productos' })
  }
}

// GET /productos/:id - obtiene un producto por su id
const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id)

    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json(producto)
  } catch (error) {
    res.status(400).json({ mensaje: 'Id no valido' })
  }
}

// POST /productos - crea un producto (requiere token)
const crearProducto = async (req, res) => {
  try {
    const { nombre, precio, descripcion, stock } = req.body

    if (!nombre || precio === undefined) {
      return res.status(400).json({ mensaje: 'Nombre y precio son obligatorios' })
    }

    const producto = await Producto.create({
      nombre,
      precio,
      descripcion,
      stock
    })

    res.status(201).json({
      mensaje: 'Producto creado',
      producto
    })
  } catch (error) {
    res.status(400).json({ mensaje: 'Datos del producto no validos' })
  }
}

// PUT /productos/:id - actualiza un producto (requiere token)
const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json({
      mensaje: 'Producto actualizado',
      producto
    })
  } catch (error) {
    res.status(400).json({ mensaje: 'Datos del producto no validos' })
  }
}

// DELETE /productos/:id - elimina un producto (requiere token)
const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByIdAndDelete(req.params.id)

    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json({
      mensaje: 'Producto eliminado',
      producto
    })
  } catch (error) {
    res.status(400).json({ mensaje: 'Id no valido' })
  }
}

module.exports = {
  obtenerProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
}
