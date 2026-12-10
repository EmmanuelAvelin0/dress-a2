const pino = require('pino');

// Logs em JSON no stdout: o Promtail coleta do Docker e envia ao Loki.
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  base: { service: 'dress-backend' },
  formatters: { level: (label) => ({ level: label }) }, // 'info' em vez de 30
  timestamp: pino.stdTimeFunctions.isoTime,
  redact: ['req.headers.authorization', 'req.headers.cookie'],
});

module.exports = logger;
