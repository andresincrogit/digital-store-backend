
const bcrypt = require('bcrypt');
const User = require('../models/User');

// Cadastra um novo usuário no banco de dados
async function createUser(data) {
  // Gera o hash da senha antes de armazená-la
  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await User.create({
    firstname: data.firstname.trim(),
    surname: data.surname.trim(),
    email: data.email.trim().toLowerCase(),
    password: hashedPassword
  });

  // Retorna somente informações públicas
  return {
    id: user.id,
    firstname: user.firstname,
    surname: user.surname,
    email: user.email
  };
}

async function getUserById(id) {
  const user = await User.findByPk(id, {
    attributes: [
      'id',
      'firstname',
      'surname',
      'email'
    ]
  });

  return user;
}

async function updateUser(id, data, authenticatedUserId) {
  // Procura o usuário no banco de dados
  const user = await User.findByPk(id);

  if (!user) {
    return 'not_found';
  }

  // Impede que um usuário altere outro cadastro
  if (user.id !== authenticatedUserId) {
    return 'forbidden';
  }

  // Atualiza somente os campos permitidos
  await user.update({
    firstname: data.firstname.trim(),
    surname: data.surname.trim(),
    email: data.email.trim().toLowerCase()
  });

  return 'updated';
}

async function deleteUser(id, authenticatedUserId) {
  // Procura o usuário no banco
  const user = await User.findByPk(id);

  // Verifica se o usuário existe
  if (!user) {
    return 'not_found';
  }

  // Impede a exclusão de outro usuário
  if (user.id !== authenticatedUserId) {
    return 'forbidden';
  }

  // Exclui o registro do banco de dados
  await user.destroy();

  return 'deleted';
}

module.exports = {
  createUser,
  getUserById,
  updateUser,
  deleteUser
};
