const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verifica as credenciais e gera um token JWT
async function generateToken(email, password) {
  const user = await User.findOne({
    where: {
      email: email.trim().toLowerCase()
    }
  });

  // Verifica se o usuário existe
  if (!user) {
    return null;
  }

  // Compara a senha enviada com o hash armazenado
  const validPassword = await bcrypt.compare(
    password,
    user.password
  );

  if (!validPassword) {
    return null;
  }

  // Verifica se a chave secreta foi configurada
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET não configurada.');
  }

  // Gera um token válido por uma hora
  const token = jwt.sign(
    { sub: String(user.id) },
    process.env.JWT_SECRET,
    {
      expiresIn: '1h',
      algorithm: 'HS256'
    }
  );

  return token;
}

module.exports = {
  generateToken
};
