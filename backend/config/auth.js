// Importamos las librerías necesarias
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const pool = require('../db'); // Conexión a la base de datos

// Estas funciones indican cómo guardar y recuperar al usuario en la sesión

// Guarda solo el ID del usuario en la sesión
passport.serializeUser((user, done) => {
  done(null, user.id); // "user" es el objeto devuelto por la estrategia
});

// Recupera el usuario completo a partir de su ID guardado en la sesión
passport.deserializeUser(async (id, done) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  done(null, rows[0]); // devuelve el usuario completo
});


// ----------------------------
// Estrategia de login con Google
// ----------------------------
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,              // ID de cliente de Google
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,      // Secreto de cliente de Google
  callbackURL: process.env.GOOGLE_CALLBACK_URL         // URL a la que Google redirige tras login
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // Verificamos si el usuario ya existe en nuestra base de datos
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [profile.emails[0].value]);

    if (rows.length > 0) {
      // Si existe, lo devolvemos
      return done(null, rows[0]);
    }

    // Si no existe, lo insertamos
    const [result] = await pool.query(
      'INSERT INTO users (name, email, provider_id) VALUES (?, ?, ?)',
      [profile.displayName, profile.emails[0].value, profile.id]
    );

    // Creamos un nuevo objeto de usuario
    const newUser = {
      id: result.insertId,
      name: profile.displayName,
      email: profile.emails[0].value
    };

    // Lo devolvemos como autenticado
    done(null, newUser);
  } catch (error) {
    done(error);
  }
}));


// ----------------------------
// Estrategia de login con GitHub
// ----------------------------
passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,              // ID de cliente de GitHub
  clientSecret: process.env.GITHUB_CLIENT_SECRET,      // Secreto de cliente de GitHub
  callbackURL: process.env.GITHUB_CALLBACK_URL         // URL a la que GitHub redirige tras login
}, async (accessToken, refreshToken, profile, done) => {
  try {
    // GitHub a veces no proporciona email, así que lo simulamos
    const email = profile.emails?.[0]?.value || `${profile.username}@github.fake`;

    // Verificamos si ya existe ese usuario
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length > 0) {
      return done(null, rows[0]);
    }

    // Si no existe, lo insertamos
    const [result] = await pool.query(
      'INSERT INTO users (name, email, provider_id) VALUES (?, ?, ?)',
      [profile.displayName || profile.username, email, profile.id]
    );

    // Devolvemos el nuevo usuario
    const newUser = {
      id: result.insertId,
      name: profile.displayName || profile.username,
      email
    };

    done(null, newUser);
  } catch (error) {
    done(error);
  }
}));
