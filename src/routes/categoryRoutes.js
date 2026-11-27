const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const authMiddleware = require('../middlewares/authMiddleware');

// Cadastrar categoria
router.post('/', authMiddleware, categoryController.createCategory);

// Listar categorias com filtros
router.get('/search', categoryController.searchCategories);

// Consultar categoria por ID
router.get('/:id', categoryController.getCategoryById);

// Atualizar categoria
router.put('/:id', authMiddleware, categoryController.updateCategory);

// Excluir categoria
router.delete('/:id', authMiddleware, categoryController.deleteCategory);

module.exports = router;
