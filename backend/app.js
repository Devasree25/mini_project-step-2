require(''dotenv'').config();
const express = require(''express'');
const { Pool } = require(''pg'');
const cors = require(''cors'');

const app = express();
const port = process.env.PORT || 5000;

const dbConfig = {
  host: process.env.DB_HOST || ''db'',
  user: process.env.DB_USER || ''postgres'',
  password: process.env.DB_PASSWORD || ''postgres'',
  database: process.env.DB_NAME || ''testdb'',
  port: parseInt(process.env.DB_PORT || ''5432'', 10),
};

const pool = new Pool(dbConfig);

app.use(express.json());
app.use(cors());

app.get(''/api/health'', (req, res) => {
  res.json({ status: ''ok'' });
});

app.get(''/api/db-time'', async (req, res) => {
  try {
    const { rows } = await pool.query(''SELECT NOW() as now'');
    res.json({ now: rows[0].now });
  } catch (err) {
    console.error(''DB error'', err);
    res.status(500).json({ error: ''Database error'', details: err.message });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
  console.log(''DB config:'', { ...dbConfig, password: ''***'' });
});
