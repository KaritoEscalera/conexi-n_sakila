const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('<h1>Servidor Sakila (Modo Sys) Corriendo </h1>');
});

app.get('/actores', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM sys_config LIMIT 10');
    res.json(rows);
});

app.get('/peliculas', async (req, res) => {
    const [rows] = await db.query('SELECT variable, value FROM sys_config LIMIT 5');
    res.json(rows);
});

app.get('/clientes', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM sys_config ORDER BY variable DESC LIMIT 5');
    res.json(rows);
});

app.get('/categorias', async (req, res) => {
    const [rows] = await db.query('SELECT set_time FROM sys_config LIMIT 5');
    res.json(rows);
});

app.get('/inventario', async (req, res) => {
    const [rows] = await db.query('SELECT variable as item FROM sys_config LIMIT 3');
    res.json(rows);
});

app.post('/actores', async (req, res) => {
    const { variable, value } = req.body;
    const [result] = await db.query('INSERT INTO sys_config (variable, value) VALUES (?, ?)', [variable, value]);
    res.json({ mensaje: "Dato añadido a sys", id: result.insertId });
});

app.post('/categorias', async (req, res) => {
    res.json({ mensaje: "Endpoint de Categoría listo" });
});

app.post('/idiomas', async (req, res) => {
    res.json({ mensaje: "Endpoint de Idioma listo" });
});

app.post('/ciudades', async (req, res) => {
    res.json({ mensaje: "Endpoint de Ciudad listo" });
});

app.post('/paises', async (req, res) => {
    res.json({ mensaje: "Endpoint de País listo" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));