
const sequelize = require('../config/database');

const Product = require('./Product');
const ProductImage = require('./ProductImage');
const ProductOption = require('./ProductOption');
const Category = require('./Category');
const ProductCategory = require('./ProductCategory');


// PRODUTOS E IMAGENS (1:N)
Product.hasMany(ProductImage, {
  foreignKey: 'product_id',
  as: 'images',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

ProductImage.belongsTo(Product, {
  foreignKey: 'product_id',
  as: 'product',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});


// PRODUTOS E OPÇÕES (1:N)
Product.hasMany(ProductOption, {
  foreignKey: 'product_id',
  as: 'options',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

ProductOption.belongsTo(Product, {
  foreignKey: 'product_id',
  as: 'product',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});


// PRODUTOS E CATEGORIAS (N:N)

// Um produto pode pertencer a várias categorias
Product.belongsToMany(Category, {
  through: ProductCategory,
  foreignKey: 'product_id',
  otherKey: 'category_id',
  as: 'categories',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

// Uma categoria pode conter vários produtos
Category.belongsToMany(Product, {
  through: ProductCategory,
  foreignKey: 'category_id',
  otherKey: 'product_id',
  as: 'products',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

// Exporta os Models e a conexão
module.exports = {
  sequelize,
  Product,
  ProductImage,
  ProductOption,
  Category,
  ProductCategory
};
