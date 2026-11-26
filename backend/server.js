require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const awsRoutes = require('./routes/aws');
const authenticateToken = require('./middleware/auth');

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));


app.use(express.json({ limit: '10kb' }));

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false
}));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/aws', awsRoutes);
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    service: 'CloudOps Dashboard API',
    timestamp: new Date().toISOString()
  });
});
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const result = await require('./db').query(
      `SELECT id, full_name, email, role, created_at
       FROM users
       WHERE id = $1`,
      [req.user.userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: 'User not found.'
      });
    }

    return res.status(200).json({
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Profile error:', error.message);

    return res.status(500).json({
      error: 'Unable to retrieve profile.'
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '127.0.0.1', () => {
  console.log(`CloudOps API running on http://127.0.0.1:${PORT}`);
});
