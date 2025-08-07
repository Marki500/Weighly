const express = require('express');
const session = require('express-session');
const cors = require('cors');
const passport = require('passport');
require('dotenv').config();

const pool = require('./db'); // Conexión a la base de datos
require('./config/auth');     // Configuración de Passport (la creamos antes)

const app = express();

// ------------------------
// Middlewares
// ------------------------

// Permitir peticiones desde el frontend (React)
app.use(cors({
  origin: 'http://localhost:5173', // Cambiar a dominio real en producción
  credentials: true               // Para poder enviar cookies (sesión)
}));

app.use(express.json()); // Para parsear JSON en las peticiones

// Manejo de sesiones
app.use(session({
  secret: process.env.SESSION_SECRET, // Clave secreta que definiste en .env
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Cambiar a true si usas HTTPS
    httpOnly: true
  }
}));

// Inicializar Passport y sesiones
app.use(passport.initialize());
app.use(passport.session());

// ------------------------
// Rutas de autenticación
// ------------------------

// Ruta para iniciar login con Google
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Callback de Google (tras iniciar sesión)
app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login-failure' }),
  (req, res) => {
    res.redirect('http://localhost:5173'); // Redirigir al frontend
  }
);

// Ruta para iniciar login con GitHub
app.get('/auth/github',
  passport.authenticate('github', { scope: ['user:email'] })
);

// Callback de GitHub
app.get('/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login-failure' }),
  (req, res) => {
    res.redirect('http://localhost:5173');
  }
);

// Cerrar sesión
app.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('http://localhost:5173');
  });
});

// Obtener datos del usuario logueado
app.get('/me', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ user: req.user });
  } else {
    res.status(401).json({ message: 'No autenticado' });
  }
});

// ------------------------
// Otras rutas existentes
// ------------------------

// Ruta de prueba simple
app.get('/', (req, res) => {
  res.send('¡Backend funcionando!');
});

// Ruta de test de conexión a la BDD
app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS solution');
    res.json({ success: true, result: rows[0].solution });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Ruta para registrar pesos
app.use('/api/pesos', require('./routes/pesos'));

app.use('/api/telegram', require('./routes/telegram'));
// Ruta para manejar autenticación

app.use('/api/vinculacion', require('./routes/vinculacion'));


// ------------------------

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
