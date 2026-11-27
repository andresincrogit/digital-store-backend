
const { ValidationError, UniqueConstraintError } = require('sequelize');
const userService = require('../services/userService');

// Recebe a requisição de cadastro
async function createUser(req, res) {
  const {
    firstname,
    surname,
    email,
    password,
    confirmPassword
  } = req.body || {};

  // Verifica os campos obrigatórios
  const fields = [firstname, surname, email, password, confirmPassword];

  if (fields.some(field =>
    typeof field !== 'string' || field.trim() === ''
  )) {
    return res.status(400).json({
      error: 'Todos os campos são obrigatórios.'
    });
  }

  // Verifica a confirmação da senha
  if (password !== confirmPassword) {
    return res.status(400).json({
      error: 'As senhas não coincidem.'
    });
  }

  try {
    const user = await userService.createUser({
      firstname,
      surname,
      email,
      password
    });

    return res.status(201).json(user);

  } catch (error) {
    // Verifica se o e-mail já está cadastrado
    if (error instanceof UniqueConstraintError) {
      return res.status(400).json({
        error: 'Este e-mail já está cadastrado.'
      });
    }

    // Trata erros de validação do Sequelize
    if (error instanceof ValidationError) {
      return res.status(400).json({
        error: 'Dados inválidos. Verifique as informações.'
      });
    }

    console.error('Erro ao cadastrar usuário:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function getUserById(req, res) {
  const id = Number(req.params.id);

  // Verifica se o ID é válido
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID inválido.'
    });
  }

  try {
    const user = await userService.getUserById(id);

    // Verifica se o usuário existe
    if (!user) {
      return res.status(404).json({
        error: 'Usuário não encontrado.'
      });
    }

    return res.status(200).json(user);

  } catch (error) {
    console.error('Erro ao buscar usuário:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function updateUser(req, res) {
  const id = Number(req.params.id);

  // Verifica se o ID é válido
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID inválido.'
    });
  }

  const { firstname, surname, email } = req.body || {};

  // Verifica os campos obrigatórios
  const fields = [firstname, surname, email];

  if (fields.some(field =>
    typeof field !== 'string' || field.trim() === ''
  )) {
    return res.status(400).json({
      error: 'Nome, sobrenome e e-mail são obrigatórios.'
    });
  }

  // Impede atualização de campos não permitidos
  const allowedFields = ['firstname', 'surname', 'email'];

  if (
    Object.keys(req.body).some(
      field => !allowedFields.includes(field)
    )
  ) {
    return res.status(400).json({
      error: 'A requisição contém campos não permitidos.'
    });
  }

  try {
    const result = await userService.updateUser(
      id,
      { firstname, surname, email },
      req.user.id
    );

    if (result === 'not_found') {
      return res.status(404).json({
        error: 'Usuário não encontrado.'
      });
    }

    if (result === 'forbidden') {
      return res.status(403).json({
        error: 'Você não pode alterar outro usuário.'
      });
    }

    // Atualização realizada sem corpo na resposta
    return res.status(204).send();

  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      return res.status(400).json({
        error: 'Este e-mail já está cadastrado.'
      });
    }

    if (error instanceof ValidationError) {
      return res.status(400).json({
        error: 'Dados inválidos.'
      });
    }

    console.error('Erro ao atualizar usuário:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function deleteUser(req, res) {
  const id = Number(req.params.id);

  // Verifica se o ID é válido
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID inválido.'
    });
  }

  try {
    const result = await userService.deleteUser(
      id,
      req.user.id
    );

    if (result === 'not_found') {
      return res.status(404).json({
        error: 'Usuário não encontrado.'
      });
    }

    if (result === 'forbidden') {
      return res.status(403).json({
        error: 'Você não pode excluir outro usuário.'
      });
    }

    // Exclusão realizada com sucesso
    return res.status(204).send();

  } catch (error) {
    console.error('Erro ao excluir usuário:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

module.exports = {
  createUser,
  getUserById,
  updateUser,
  deleteUser
};
