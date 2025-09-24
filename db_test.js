const pool = require('./db'); // Asegúrate de que la ruta sea correcta

async function testDatabaseConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ ¡Conexión exitosa a la base de datos!');
        connection.release(); // Libera la conexión de vuelta al pool
    } catch (error) {
        console.error('❌ Error al conectar a la base de datos:', error.message);
    } finally {
        // Cierra el pool después de la prueba si es necesario, 
        // pero generalmente se mantiene abierto para la aplicación.
        // await pool.end();
    }
}

testDatabaseConnection();