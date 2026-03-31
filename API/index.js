// Importaciones
const express = require('express');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();


app.use(express.json());


const PORT = process.env.PORT || 3000;


const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});


app.get('/', (req, res) => {
    res.send('API funcionando');
});

app.get('/test-db', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Levantar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});

app.get('/productos', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, nombre, precio FROM productos');
        res.json(result.rows); 
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/*const express=  require('express');
const app= express();

app.use(express.json());
require ('dotenv').config();

DATABASE_URL=''
port=3000

process.


//const {Pool} = require('pg');

const pool =new Pool({
    connectionString: process.DATABASE_URL,
    ssl:{
        rejectUnauthorized: false
    }
})

module.exports =pool;
*/
