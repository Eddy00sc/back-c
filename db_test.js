const pool = require('./db'); // Asegúrate de que la ruta sea correcta

// Tabla para extraer datos
const tableName = 'usuarios';

async function testDatabaseConnection() {
    let connection;
    try {
        connection = await pool.getConnection();
        // console.log(pool.getConnection());
        console.log('✅ ¡Conexión exitosa a la base de datos!');

        const query = `SELECT * FROM ${tableName} LIMIT 10`;
        const [rows] = await connection.query(query);
        // console.log(pool.getConnection());

        if (rows.length > 0) {
            console.log(`\nPrimeros 10 registros de la tabla ${tableName}:`);
            console.table(rows);
        } else {
            console.log(`\n La tabla "${tableName}" no contiene registros`);
        }

        //connection.release(); // Libera la conexión de vuelta al pool
    } catch (error) {
        console.error('❌ Error al conectar a la base de datos:', error.message);
    } finally {
        if (connection) {
            connection.release();
        }

        // Cierra el pool después de la prueba si es necesario, 
        // pero generalmente se mantiene abierto para la aplicación.
        // await pool.end();
    }
}

testDatabaseConnection();