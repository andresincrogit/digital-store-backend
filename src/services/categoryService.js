const Category = require('../models/Category');

async function createCategory(data) {
  const category = await Category.create({
    name: data.name.trim(),
    slug: data.slug.trim(),
    use_in_menu: data.use_in_menu ?? false
  });

  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    use_in_menu: category.use_in_menu
  };
}

async function getCategoryById(id) {
  const category = await Category.findByPk(id, {
    attributes: [
      'id',
      'name',
      'slug',
      'use_in_menu'
    ]
  });

  return category;
}

async function searchCategories(filters) {
  const {
    limit,
    page,
    fields,
    use_in_menu
  } = filters;

  // Configura os campos e filtros da consulta
  const options = {
    attributes: fields,
    where: {},
    order: [['id', 'ASC']]
  };

  // Aplica o filtro do menu, se informado
  if (use_in_menu !== undefined) {
    options.where.use_in_menu = use_in_menu;
  }

  // Aplica paginação, exceto quando limit = -1
  if (limit !== -1) {
    options.limit = limit;
    options.offset = (page - 1) * limit;
  }

  // Busca as categorias e conta o total
  const { count, rows } = await Category.findAndCountAll(options);

  return {
    data: rows,
    total: count,
    limit,
    page
  };
}

async function updateCategory(id, data) {
  // Procura a categoria pelo ID
  const category = await Category.findByPk(id);

  // Verifica se a categoria existe
  if (!category) {
    return 'not_found';
  }

  // Atualiza os dados permitidos
  const updatedData = {
    name: data.name.trim(),
    slug: data.slug.trim()
  };

  // Atualiza use_in_menu somente se informado
  if (data.use_in_menu !== undefined) {
    updatedData.use_in_menu = data.use_in_menu;
  }

  await category.update(updatedData);

  return 'updated';
}

async function deleteCategory(id) {
  // Procura a categoria pelo ID
  const category = await Category.findByPk(id);

  // Verifica se a categoria existe
  if (!category) {
    return 'not_found';
  }

  // Exclui a categoria do banco de dados
  await category.destroy();

  return 'deleted';
}

module.exports = {
  createCategory,
  getCategoryById,
  searchCategories,
  updateCategory,
  deleteCategory
};

