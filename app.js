const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); 
const db = require('./db');  
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Ruta de prueba para verificar la conexión
app.get('/', (req, res) => {
    res.send('API funcionando correctamente');
});

// Importa y usa las rutas de autenticación
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

// Importa y usa las rutas de usaurios
const userRoutes = require('./routes/usuarios');
app.use('/usuarios', userRoutes);

// Inicia el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
}); 
