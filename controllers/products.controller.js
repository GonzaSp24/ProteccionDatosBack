const { Producto } = require('../models');

// Obtener todos los productos
const getProducts = async (req, res) => {
    try {
        const productos = await Producto.findAll();
        res.json({ status: 200, data: productos });
    } catch (error) {
        res.status(500).json({ status: 500, message: 'Error al obtener productos', error: error.message });
    }
};

// Obtener producto por ID
const getProductById = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ status: 404, message: 'Producto no encontrado' });
        }
        res.json({ status: 200, data: producto });
    } catch (error) {
        res.status(500).json({ status: 500, message: 'Error al obtener producto', error: error.message });
    }
};

// Crear nuevo producto
const createProduct = async (req, res) => {
    const { nombre, precio } = req.body;
    try {
        if (!nombre || !precio) {
            return res.status(400).json({ status: 400, message: 'Faltan campos obligatorios' });
        }
        const nuevoProducto = await Producto.create({ nombre, precio });
        res.status(201).json({ status: 201, data: nuevoProducto, message: 'Producto creado exitosamente' });
    } catch (error) {
        res.status(500).json({ status: 500, message: 'Error al crear producto', error: error.message });
    }
};

// Editar producto
const updateProduct = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ status: 404, message: 'Producto no encontrado' });
        }

        const { nombre, precio } = req.body;
        producto.nombre = nombre || producto.nombre;
        producto.precio = precio || producto.precio;

        await producto.save();

        res.status(200).json({ status: 200, message: 'Producto editado exitosamente', data: producto });
    } catch (error) {
        res.status(500).json({ status: 500, message: 'Error al editar producto', error: error.message });
    }
};

// Eliminar producto
const deleteProduct = async (req, res) => {
    try {
        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ status: 404, message: 'Producto no encontrado' });
        }

        await producto.destroy();

        res.status(200).json({ status: 200, message: 'Producto eliminado exitosamente' });
    } catch (error) {
        res.status(500).json({ status: 500, message: 'Error al eliminar producto', error: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
