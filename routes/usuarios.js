// routes/usuarios.js

const express = require('express');
const router = express.Router();
const db = require('../db'); // Asegúrate que la ruta a tu archivo db.js sea correcta

// --- RUTAS DEL CRUD PARA USUARIOS ---

// READ (Obtener todos los usuarios)
router.get('/', async (req, res) => {
  try {
    // No seleccionamos el password por seguridad
    const [rows] = await db.query('SELECT id_user, nombre, apellido, tipo_user, username FROM usuarios');
    res.json(rows);
  } catch (error) {
    console.error('Error en GET /usuarios:', error);
    res.status(500).json({ message: 'Error al obtener los usuarios' });
  }
});

// CREATE (Crear un nuevo usuario)
router.post('/', async (req, res) => {
  try {
    const { nombre, apellido, tipo_user, username, password } = req.body;
    // IMPORTANTE: En una aplicación real, NUNCA guardes la contraseña en texto plano.
    // Deberías "hashearla" usando una librería como bcrypt.
    const [result] = await db.query(
      'INSERT INTO usuarios (nombre, apellido, tipo_user, username, password) VALUES (?, ?, ?, ?, ?)',
      [nombre, apellido, tipo_user, username, password]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    console.error('Error en POST /usuarios:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'El nombre de usuario ya existe.' });
    }
    res.status(500).json({ message: 'Error al crear el usuario' });
  }
});

// UPDATE (Actualizar un usuario por su ID)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, tipo_user, username } = req.body;
    const [result] = await db.query(
      'UPDATE usuarios SET nombre = ?, apellido = ?, tipo_user = ?, username = ? WHERE id_user = ?',
      [nombre, apellido, tipo_user, username, id]
    );

    if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json({ message: 'Usuario actualizado correctamente' });
  } catch (error) {
    console.error('Error en PUT /usuarios/:id:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'El nombre de usuario ya existe.' });
    }
    res.status(500).json({ message: 'Error al actualizar el usuario' });
  }
});

// DELETE (Eliminar un usuario por su ID)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query('DELETE FROM usuarios WHERE id_user = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.status(204).send(); // 204 No Content
  } catch (error) {
    console.error('Error en DELETE /usuarios/:id:', error);
    res.status(500).json({ message: 'Error al eliminar el usuario' });
  }
});

module.exports = router;