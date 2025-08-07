const express = require('express');
const router = express.Router();
const pool = require('../db');

function generarCodigo() {
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `VINCULA-${random}`;
}

// GET /api/telegram/code?user_id=2
router.get('/code', async (req, res) => {
  const userId = req.query.user_id;
  if (!userId) return res.status(400).json({ success: false, message: 'user_id requerido' });

  try {
    const [rows] = await pool.query('SELECT telegram_link_code FROM users WHERE id = ?', [userId]);
    let code = rows[0]?.telegram_link_code;

    if (!code) {
      code = generarCodigo();
      await pool.query('UPDATE users SET telegram_link_code = ? WHERE id = ?', [code, userId]);
    }

    res.json({ success: true, code });
  } catch (err) {
    console.error('Error generando código:', err);
    res.status(500).json({ success: false, message: 'Error interno' });
  }
});

module.exports = router;
