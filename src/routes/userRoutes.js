const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

// Cadastrar usuário
router.post('/', userController.createUser);

// Gerar token JWT
router.post('/token', authController.generateToken);

// Rota temporária para testar autenticação
router.get('/auth-check', authMiddleware, (req, res) => {
  return res.status(200).json({
    message: 'Token válido!',
    userId: req.user.id
  });
});

// Consultar usuário pelo ID
router.get('/:id', userController.getUserById);

// Atualizar usuário
router.put('/:id', authMiddleware, userController.updateUser);

// Excluir usuário
router.delete('/:id', authMiddleware, userController.deleteUser);

module.exports = router;
