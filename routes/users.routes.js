const express = require('express');
const router = express.Router();
const { getUsuarios, getUsuarioById, createUsuario, updateUsuario, deleteUsuario, updateUserRole } = require('../controllers/users.controller');
const verifyToken = require('../middlewares/verifyToken');
const isAdmin = require('../middlewares/isAdmin');

// Rutas de Usuarios
// La ruta para obtener todos los usuarios y la de edición de rol son solo para admins
router.get('/', getUsuarios);
router.get('/:id', getUsuarioById);
router.post('/', verifyToken, isAdmin, createUsuario);
router.put('/:id', verifyToken, isAdmin, updateUsuario);
router.delete('/:id', verifyToken, isAdmin, deleteUsuario);
router.put('/:id/rol', verifyToken, isAdmin, updateUserRole);

module.exports = router;
