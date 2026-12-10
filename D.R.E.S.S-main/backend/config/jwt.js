// Segredo JWT centralizado. Em produção é obrigatório definir JWT_SECRET.
const secret = process.env.JWT_SECRET;

if (!secret && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET não definido (obrigatório em produção)');
}

module.exports = { JWT_SECRET: secret || 'segredo_dev_somente_local' };
