const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/buscar-codigo/:codigo', async (req, res) => {
  const { codigo } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT id, name, email FROM users WHERE telegram_link_code = ? AND telegram_chat_id IS NULL',
      [codigo]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Código no válido o ya vinculado.' });
    }

    res.json({ success: true, user: rows[0] });
    } catch (err) {
    console.error('Error al buscar el código:', err.message, err);
    res.status(500).json({ success: false, message: 'Error del servidor' });
        }
});

module.exports = router;
