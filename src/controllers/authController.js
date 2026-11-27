const authService = require('../services/authService');

// Recebe as credenciais e solicita a geração do token
async function generateToken(req, res) {
  const { email, password } = req.body || {};

  // Verifica se os dados foram enviados corretamente
  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !email.trim() ||
    !password.trim()
  ) {
    return res.status(400).json({
      error: 'E-mail e senha são obrigatórios.'
    });
  }

  try {
    const token = await authService.generateToken(
      email,
      password
    );

    if (!token) {
      return res.status(400).json({
        error: 'E-mail ou senha inválidos.'
      });
    }

    return res.status(200).json({ token });

  } catch (error) {
    console.error('Erro na autenticação:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

module.exports = {
  generateToken
};

