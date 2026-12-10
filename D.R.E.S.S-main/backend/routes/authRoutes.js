const express = require('express');
const router = express.Router();
const usuarioService = require('../services/usuarioService');
const { autenticar, autorizar } = require('../middleware/auth');
const { loginTotal } = require('../observability/metrics');

router.post('/login', async (req, res) => {
  try {
    const { username, senha } = req.body;
    const resultado = await usuarioService.login(username, senha);
    loginTotal.inc({ resultado: 'sucesso' });
    res.json(resultado);
  } catch (err) {
    loginTotal.inc({ resultado: err.status === 401 ? 'falha' : 'erro' });
    res.status(err.status || 500).json({ erro: err.message || 'Erro interno' });
  }
});

// Apenas ADMIN autenticado pode criar usuários (antes a rota era pública e permitia criar ADMIN).
router.post('/registrar', autenticar, autorizar('ADMIN'), async (req, res) => {
  try {
    const usuario = await usuarioService.registrar(req.body);
    res.status(201).json(usuario);
  } catch (err) {
    res.status(err.status || 500).json({ erro: err.message || 'Erro interno' });
  }
});

module.exports = router;
