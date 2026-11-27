
const { ValidationError } = require('sequelize');
const categoryService = require('../services/categoryService');

// Recebe a requisição de cadastro de categoria
async function createCategory(req, res) {
  const data = req.body;

  // Verifica se o corpo da requisição é válido
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return res.status(400).json({
      error: 'Dados da categoria inválidos.'
    });
  }

  const { name, slug, use_in_menu } = data;

  // Verifica os campos obrigatórios
  if (
    typeof name !== 'string' ||
    typeof slug !== 'string' ||
    !name.trim() ||
    !slug.trim()
  ) {
    return res.status(400).json({
      error: 'Nome e slug são obrigatórios.'
    });
  }

  // Verifica se use_in_menu é booleano
  if (
    use_in_menu !== undefined &&
    typeof use_in_menu !== 'boolean'
  ) {
    return res.status(400).json({
      error: 'use_in_menu deve ser true ou false.'
    });
  }

  // Impede o envio de campos não permitidos
  const allowedFields = ['name', 'slug', 'use_in_menu'];

  if (Object.keys(data).some(
    field => !allowedFields.includes(field)
  )) {
    return res.status(400).json({
      error: 'A requisição contém campos não permitidos.'
    });
  }

  try {
    const category = await categoryService.createCategory({
      name,
      slug,
      use_in_menu
    });

    return res.status(201).json(category);

  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        error: 'Dados inválidos. Verifique as informações.'
      });
    }

    console.error('Erro ao cadastrar categoria:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function getCategoryById(req, res) {
  const id = Number(req.params.id);

  // Verifica se o ID é válido
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID inválido.'
    });
  }

  try {
    const category = await categoryService.getCategoryById(id);

    // Verifica se a categoria existe
    if (!category) {
      return res.status(404).json({
        error: 'Categoria não encontrada.'
      });
    }

    return res.status(200).json(category);

  } catch (error) {
    console.error('Erro ao buscar categoria:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function searchCategories(req, res) {
  const {
    limit = '12',
    page = '1',
    fields,
    use_in_menu
  } = req.query;

  // Valida a quantidade por página
  const parsedLimit = Number(limit);

  if (
    typeof limit !== 'string' ||
    !/^-?\d+$/.test(limit) ||
    !Number.isSafeInteger(parsedLimit) ||
    (parsedLimit !== -1 && parsedLimit <= 0)
  ) {
    return res.status(400).json({
      error: 'Limit deve ser um inteiro positivo ou -1.'
    });
  }

  // Quando limit = -1, a página não afeta a busca
  let parsedPage = 1;

  if (parsedLimit !== -1) {
    parsedPage = Number(page);

    if (
      typeof page !== 'string' ||
      !/^\d+$/.test(page) ||
      !Number.isSafeInteger(parsedPage) ||
      parsedPage <= 0
    ) {
      return res.status(400).json({
        error: 'Page deve ser um inteiro positivo.'
      });
    }

    if (!Number.isSafeInteger((parsedPage - 1) * parsedLimit)) {
      return res.status(400).json({
        error: 'Paginação fora do intervalo permitido.'
      });
    }
  }

  // Define os campos disponíveis para consulta
  const allowedFields = ['id', 'name', 'slug', 'use_in_menu'];

  let selectedFields = allowedFields;

  if (fields !== undefined) {
    if (typeof fields !== 'string' || !fields.trim()) {
      return res.status(400).json({
        error: 'Fields inválido.'
      });
    }

    selectedFields = [...new Set(
      fields.split(',').map(field => field.trim())
    )];

    if (selectedFields.some(
      field => !allowedFields.includes(field)
    )) {
      return res.status(400).json({
        error: 'Um ou mais campos informados são inválidos.'
      });
    }
  }

  // Valida o filtro use_in_menu
  let menuFilter;

  if (use_in_menu !== undefined) {
    if (use_in_menu !== 'true' && use_in_menu !== 'false') {
      return res.status(400).json({
        error: 'use_in_menu deve ser true ou false.'
      });
    }

    menuFilter = use_in_menu === 'true';
  }

  try {
    const result = await categoryService.searchCategories({
      limit: parsedLimit,
      page: parsedPage,
      fields: selectedFields,
      use_in_menu: menuFilter
    });

    return res.status(200).json(result);

  } catch (error) {
    console.error('Erro ao listar categorias:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function updateCategory(req, res) {
  const id = Number(req.params.id);

  // Valida o ID
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID inválido.'
    });
  }

  const data = req.body;

  // Verifica se o corpo da requisição é válido
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return res.status(400).json({
      error: 'Dados da categoria inválidos.'
    });
  }

  const { name, slug, use_in_menu } = data;

  // Valida os campos obrigatórios
  if (
    typeof name !== 'string' ||
    typeof slug !== 'string' ||
    !name.trim() ||
    !slug.trim()
  ) {
    return res.status(400).json({
      error: 'Nome e slug são obrigatórios.'
    });
  }

  // Valida o campo use_in_menu
  if (
    use_in_menu !== undefined &&
    typeof use_in_menu !== 'boolean'
  ) {
    return res.status(400).json({
      error: 'use_in_menu deve ser true ou false.'
    });
  }

  // Impede campos não permitidos
  const allowedFields = ['name', 'slug', 'use_in_menu'];

  if (Object.keys(data).some(
    field => !allowedFields.includes(field)
  )) {
    return res.status(400).json({
      error: 'A requisição contém campos não permitidos.'
    });
  }

  try {
    const result = await categoryService.updateCategory(
      id,
      { name, slug, use_in_menu }
    );

    if (result === 'not_found') {
      return res.status(404).json({
        error: 'Categoria não encontrada.'
      });
    }

    // Atualização realizada com sucesso
    return res.status(204).send();

  } catch (error) {
    if (error instanceof ValidationError) {
      return res.status(400).json({
        error: 'Dados inválidos.'
      });
    }

    console.error('Erro ao atualizar categoria:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

async function deleteCategory(req, res) {
  const id = Number(req.params.id);

  // Verifica se o ID é válido
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: 'ID inválido.'
    });
  }

  try {
    const result = await categoryService.deleteCategory(id);

    // Verifica se a categoria existe
    if (result === 'not_found') {
      return res.status(404).json({
        error: 'Categoria não encontrada.'
      });
    }

    // Exclusão realizada com sucesso
    return res.status(204).send();

  } catch (error) {
    console.error('Erro ao excluir categoria:', error);

    return res.status(500).json({
      error: 'Erro interno do servidor.'
    });
  }
}

module.exports = {
  createCategory,
  getCategoryById,
  searchCategories,
  updateCategory,
  deleteCategory
};
