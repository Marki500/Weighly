// backend/routes/auth.js

const express = require('express');
const passport = require('passport');

const router = express.Router();

// ---------------
// GOOGLE LOGIN
// ---------------

// Inicia login con Google
router.get('/google', passport.authenticate('google', {
  scope: ['profile', 'email'] // Pedimos acceso a nombre y correo
}));

// Ruta de callback que Google usará tras el login
router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/login-failed', // Si falla el login
    session: true // <- Necesario si usas sesiones
  }),
  (req, res) => {
    // Si el login es correcto, redirige a la app frontend
    res.redirect('http://localhost:5173'); // Cambia esto si usas otra URL
  }
);

// ---------------
// GITHUB LOGIN
// ---------------

// Inicia login con GitHub
router.get('/github', passport.authenticate('github', {
  scope: ['user:email'] // Pedimos el email
}));

// Ruta de callback que GitHub usará tras el login
router.get('/github/callback',
  passport.authenticate('github', {
    failureRedirect: '/login-failed',
    session: true
  }),
  (req, res) => {
    res.redirect('http://localhost:5173'); // Redirige al frontend
  }
);

// ---------------
// CERRAR SESIÓN
// ---------------

router.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

module.exports = router;
