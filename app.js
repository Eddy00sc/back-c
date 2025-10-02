const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const port = 3308;

// Configuración de la conexión a la base de datos
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Reemplaza con tu usuario de MySQL
    password: 'root123',  // Reemplaza con tu contraseña de MySQL
    database: 'Calificaciones', // Reemplaza con el nombre de tu base de datos
});

// Conexión a MySQL
db.connect(err => {
    if (err) {
        console.error('Error al conectar a la base de datos:', err);
        return;
    }
    console.log('Conectado a la base de datos MySQL.');
});

// Middleware para parsear los datos del formulario
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// Ruta de login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).send('Por favor, ingresa un nombre de usuario y una contraseña.');
    }

    const query = 'SELECT * FROM usuarios WHERE username = ? AND password = ?';

    db.query(query, [username, password], (err, results) => {
        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).send('Error en el servidor.');
        }

        if (results.length > 0) {
            // Usuario encontrado
            res.send(`¡Bienvenido, ${username}! Acceso concedido.`);
        } else {
            // Usuario no encontrado
            res.status(401).send('Nombre de usuario o contraseña incorrectos.');
        }
    });
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});