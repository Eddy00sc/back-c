const express = require('express');
const router = express.Router();
const db = require('../db'); // Asegúrate de que la ruta sea correcta

// Ruta POST para el login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Faltan credenciales' });
    }

    try {
        // Ejecuta la consulta a tu base de datos
        // Asegúrate de que la consulta busque el usuario y el tipo
        const [rows] = await db.query('SELECT username, tipo_user FROM usuarios WHERE username = ? AND password = ?', [username, password]);

        if (rows.length > 0) {
            // Usuario encontrado, credenciales válidas
            const user = rows[0];
            res.status(200).json({
                success: true,
                message: 'Acceso exitoso',
                userType: user.tipo_user
            });
        } else {
            // Usuario no encontrado o credenciales inválidas
            res.status(401).json({
                success: false,
                message: 'Credenciales inválidas'
            });
        }
    } catch (error) {
        console.error('Error al procesar el login:', error);
        res.status(500).json({
            success: false,
            message: 'Error interno del servidor'
        });
    }
});

module.exports = router;