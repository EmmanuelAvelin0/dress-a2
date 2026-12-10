process.env.LOG_LEVEL = 'silent';
const request = require('supertest');

jest.mock('../config/database', () => ({ query: jest.fn() }));

const app = require('../server');

describe('observabilidade e segurança básica', () => {
  test('GET /health responde ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /metrics expõe métricas HTTP no formato Prometheus', async () => {
    await request(app).get('/rota-que-nao-existe');
    const res = await request(app).get('/metrics');
    expect(res.status).toBe(200);
    expect(res.text).toContain('http_request_duration_seconds_bucket');
    expect(res.text).toContain('http_requests_total');
    expect(res.text).toContain('process_cpu_seconds_total');
  });

  test('POST /auth/registrar exige autenticação', async () => {
    const res = await request(app).post('/auth/registrar').send({ username: 'x', senha: 'y', perfil: 'ADMIN' });
    expect(res.status).toBe(401);
  });
});
