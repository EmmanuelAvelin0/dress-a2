const initDatabase = require('./config/initDatabase');
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pinoHttp = require('pino-http');
const logger = require('./observability/logger');
const { metricsMiddleware, metricsHandler } = require('./observability/metrics');

const authRoutes = require('./routes/authRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const produtoRoutes = require('./routes/produtoRoutes');
const vendaRoutes = require('./routes/vendaRoutes');
const relatorioRoutes = require('./routes/relatorioRoutes');

const app = express();
app.use(pinoHttp({
  logger,
  autoLogging: { ignore: (req) => req.url === '/metrics' || req.url === '/health' },
  serializers: {
    req: (req) => ({ id: req.id, method: req.method, url: req.url }),
    res: (res) => ({ statusCode: res.statusCode }),
  },
  customLogLevel: (req, res, err) => (err || res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info'),
}));
app.use(metricsMiddleware);
app.use(cors());
app.use(express.json());

app.get('/metrics', metricsHandler);
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/auth', authRoutes);
app.use('/clientes', clienteRoutes);
app.use('/produtos', produtoRoutes);
app.use('/vendas', vendaRoutes);
app.use('/relatorios', relatorioRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  initDatabase()
    .then(() => {
      app.listen(PORT, () => logger.info(`Servidor rodando na porta ${PORT}`));
    })
    .catch((error) => {
      logger.error({ err: error.message }, 'Erro ao inicializar banco');
      process.exit(1);
    });
}


module.exports = app;