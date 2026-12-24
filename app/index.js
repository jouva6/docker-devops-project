const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'devops',
  password: process.env.DB_PASSWORD || 'devops123',
  database: process.env.DB_NAME || 'devopsdb',
  port: 5432
});

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as time');
    res.send(`
      <h1>Projet Docker DevOps</h1>
      <p>Application Node.js + PostgreSQL + Nginx</p>
      <p>Heure de la base de données : ${result.rows[0].time}</p>
    `);
  } catch (err) {
    res.status(500).send('Erreur de connexion à la base de données : ' + err.message);
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
