require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const openApiDoc = require('./docs/openapi.json');
const { sequelize } = require('./models');
const path = require('path');
const chatRoutes = require('./routes/chatRoutes');

const authRoutes = require('./routes/authRoutes');
const seriesRoutes = require('./routes/seriesRoutes');
const monsterRoutes = require('./routes/monsterRoutes');
const loadoutRoutes = require('./routes/loadoutRoutes');
const huntLogRoutes = require('./routes/huntLogRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'WyvernDex PWS API berjalan dengan baik.',
    version: '1.0.0',
  });
});

app.use('/api/chat', chatRoutes);
app.use(express.static(path.join(__dirname, 'public')));

// Gunakan CDN untuk aset Swagger UI agar tampil normal di Vercel serverless
const SWAGGER_CSS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui.min.css';
const SWAGGER_JS_URL = [
  'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-bundle.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.17.14/swagger-ui-standalone-preset.min.js',
];

app.use(
  '/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(openApiDoc, {
    customCssUrl: SWAGGER_CSS_URL,
    customJs: SWAGGER_JS_URL,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/series', seriesRoutes);
app.use('/api/monsters', monsterRoutes);
app.use('/api/loadouts', loadoutRoutes);
app.use('/api/hunt-logs', huntLogRoutes);
app.use('/api/users', userRoutes);

// Test koneksi database (non-blocking untuk Vercel serverless)
sequelize
  .authenticate()
  .then(() => {
    console.log('Koneksi ke PostgreSQL Supabase berhasil.');
  })
  .catch((err) => {
    console.error('Gagal terkoneksi ke database:', err.message);
  });

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;