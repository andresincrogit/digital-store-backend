
const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      error: 'Token de autenticação não fornecido.'
    });
  }

  const match = authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({
      error: 'Formato de autenticação inválido.'
    });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      error: 'Erro na configuração do servidor.'
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(
      match[1],
      process.env.JWT_SECRET,
      { algorithms: ['HS256'] }
    );
  } catch (error) {
    return res.status(401).json({
      error: 'Token inválido ou expirado.'
    });
  }

  const userId = Number(decoded.sub);

  if (!Number.isSafeInteger(userId) || userId <= 0) {
    return res.status(401).json({
      error: 'Token inválido.'
    });
  }

  try {
    // Confirma que o usuário ainda existe
    const user = await User.findByPk(userId, {
      attributes: ['id']
    });

    if (!user) {
      return res.status(401).json({
        error: 'Usuário autenticado não existe mais.'
      });
    }

    req.user = {
      id: user.id
    };

    return next();

  } catch (error) {
    console.error('Erro ao verificar usuário:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

module.exports = authMiddleware;
