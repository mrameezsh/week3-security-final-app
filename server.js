require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

const { run, get, initDatabase } = require('./db');
const logger = require('./logger');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-change-this';

app.set('view engine', 'ejs');
app.use(helmet());
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));
app.use(cookieParser());

function createToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
}

function requireAuth(req, res, next) {
  const token = req.cookies.auth_token;

  if (!token) {
    logger.warn('Unauthorized access attempt: missing token', {
      event: 'auth_missing_token',
      route: req.originalUrl,
      ip: req.ip
    });
    return res.redirect('/login');
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (error) {
    logger.warn('Unauthorized access attempt: invalid token', {
      event: 'auth_invalid_token',
      route: req.originalUrl,
      error: error.message,
      ip: req.ip
    });
    res.clearCookie('auth_token');
    return res.redirect('/login');
  }
}

function validateSignupInput(username, name, email, password) {
  const errors = [];
  if (!validator.isAlphanumeric(username || '')) errors.push('Username must contain only letters and numbers.');
  if (!validator.isLength(username || '', { min: 3, max: 20 })) errors.push('Username must be between 3 and 20 characters.');
  if (!validator.isLength(name || '', { min: 2, max: 50 })) errors.push('Name must be between 2 and 50 characters.');
  if (!validator.isEmail(email || '')) errors.push('Invalid email address.');
  if (!validator.isLength(password || '', { min: 8, max: 72 })) errors.push('Password must be between 8 and 72 characters.');
  return errors;
}

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/signup', (req, res) => {
  res.render('signup', { error: null });
});

app.post('/signup', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const errors = validateSignupInput(username, name, email, password);

    if (errors.length > 0) {
      logger.warn('Signup validation failed', {
        event: 'signup_validation_failed',
        username,
        email,
        errors
      });
      return res.status(400).render('signup', { error: errors.join(' ') });
    }

    const safeName = validator.escape(name);
    const hashedPassword = await bcrypt.hash(password, 10);

    await run(
      'INSERT INTO users (username, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
      [username, safeName, email, hashedPassword, 'user']
    );

    logger.info('User signed up', {
      event: 'signup_success',
      username,
      email
    });

    res.redirect('/login');
  } catch (error) {
    logger.warn('Signup failed', {
      event: 'signup_failed',
      reason: error.message
    });
    res.status(400).render('signup', { error: 'Signup failed. Username or email may already exist.' });
  }
});

app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
  try {
    const username = String(req.body.username || '').trim();
    const password = String(req.body.password || '');
    const user = await get('SELECT * FROM users WHERE username = ?', [username]);

    if (!user) {
      logger.warn('Login failed', { event: 'login_failed', username, reason: 'user_not_found', ip: req.ip });
      return res.status(401).render('login', { error: 'Invalid credentials.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      logger.warn('Login failed', { event: 'login_failed', username, reason: 'wrong_password', ip: req.ip });
      return res.status(401).render('login', { error: 'Invalid credentials.' });
    }

    const token = createToken(user);

    res.cookie('auth_token', token, {
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 1000
    });

    logger.info('Login successful', { event: 'login_success', username: user.username, role: user.role, ip: req.ip });
    res.redirect('/profile');
  } catch (error) {
    logger.error('Login error', { event: 'login_error', error: error.message });
    res.status(500).render('login', { error: 'Something went wrong. Please try again.' });
  }
});

app.get('/profile', requireAuth, async (req, res) => {
  const user = await get('SELECT id, username, name, email, role, created_at FROM users WHERE id = ?', [req.user.id]);
  if (!user) {
    logger.warn('Profile access failed because user no longer exists', { event: 'profile_user_missing', userId: req.user.id });
    res.clearCookie('auth_token');
    return res.redirect('/login');
  }

  logger.info('Profile viewed', { event: 'profile_view', username: user.username });
  res.render('profile', { user });
});

app.get('/security-status', (req, res) => {
  res.render('security-status');
});

app.get('/logout', (req, res) => {
  logger.info('User logged out', { event: 'logout' });
  res.clearCookie('auth_token');
  res.redirect('/login');
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Week 3 secure app running at http://localhost:${PORT}`);
      console.log('Default admin login: admin / Admin@12345');
      logger.info('Application started', { event: 'app_started', url: `http://localhost:${PORT}` });
    });
  })
  .catch((error) => {
    logger.error('Failed to initialize database', { event: 'database_init_failed', error: error.message });
    console.error('Failed to initialize database:', error);
    process.exit(1);
  });
