require('dotenv').config();

const express = require('express');
const { Pool } = require('pg');

const app = express();

app.use(express.json());
app.use(express.static('public'));

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.get('/api/menus', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM menus ORDER BY created_at ASC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'メニュー取得に失敗しました' });
  }
});

app.post('/api/menus', async (req, res) => {
  try {
    const { menu_name, price, comment } = req.body;

    const result = await pool.query(
      'INSERT INTO menus (menu_name, price, comment) VALUES ($1, $2, $3) RETURNING *',
      [menu_name, price, comment]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'メニュー追加に失敗しました' });
  }
});

app.listen(process.env.PORT || 3037, () => {
  console.log(`サーバが起動しました:http://localhost:${process.env.PORT || 3037}`);
});