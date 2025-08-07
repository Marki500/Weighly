const express = require('express');
const router = express.Router();
const pool = require('../db');

// POST /api/pesos
router.post('/', async (req, res) => {
  const { user_id, peso, fecha } = req.body;

  if (!user_id || !peso) {
    return res.status(400).json({ success: false, message: 'user_id y peso son requeridos' });
  }

  try {
    const fechaFinal = fecha || new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    const [result] = await pool.query(
      'INSERT INTO weights (user_id, weight, date) VALUES (?, ?, ?)',
      [user_id, peso, fechaFinal]
    );

    res.json({ success: true, message: 'Peso registrado correctamente', id: result.insertId });
  } catch (error) {
    console.error('Error al guardar el peso:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
});

// ✅ NUEVA RUTA: GET /api/pesos
router.get('/', async (req, res) => {
  const userId = req.query.user_id;

  if (!userId) {
    return res.status(400).json({ error: 'Falta user_id' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, user_id, date, weight, comment, origin FROM weights WHERE user_id = ? ORDER BY date DESC',
      [userId]
    );

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener los pesos:', error);
    res.status(500).json({ error: 'Error al obtener los pesos' });
  }
});

module.exports = router;
