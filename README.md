# Digital Store — Back-end

Projeto de Back-end desenvolvido durante o curso Geração Tech 4.0, utilizando Node.js, Express, MySQL e Sequelize.

## Tecnologias utilizadas

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JSON Web Token (JWT)
- bcrypt
- Dotenv
- Nodemon

## Funcionalidades implementadas

### Usuários
- Cadastro de usuários
- Consulta por ID
- Atualização de usuários
- Exclusão de usuários
- Autenticação JWT
- Hash de senhas com bcrypt

### Categorias
- Cadastro de categorias
- Consulta por ID
- Listagem com paginação
- Filtros e seleção de campos
- Atualização de categorias
- Exclusão de categorias

### Produtos
- Estrutura do banco de dados
- Models Sequelize
- Relacionamentos entre produtos, categorias, imagens e opções
- Endpoints de produtos em desenvolvimento

## Banco de dados

Tabelas implementadas:

- users
- categories
- products
- product_images
- product_options
- product_categories

A estrutura do banco é gerenciada por migrations do Sequelize.

## Instalação

Clone o repositório e instale as dependências:

    npm install

Crie um arquivo `.env` na raiz do projeto:

    PORT=3000
    DB_HOST=localhost
    DB_PORT=3306
    DB_NAME=digital_store
    DB_USER=seu_usuario
    DB_PASSWORD=sua_senha
    JWT_SECRET=sua_chave_secreta

Crie o banco MySQL `digital_store` e execute:

    npx sequelize-cli db:migrate

Inicie o servidor:

    npm run dev

A API estará disponível em:

    http://localhost:3000

## Endpoints implementados

### Usuários

| Método | Rota | Descrição |
|---|---|---|
| POST | /v1/user | Cadastrar |
| POST | /v1/user/token | Autenticar |
| GET | /v1/user/:id | Consultar |
| PUT | /v1/user/:id | Atualizar |
| DELETE | /v1/user/:id | Excluir |

### Categorias

| Método | Rota | Descrição |
|---|---|---|
| POST | /v1/category | Cadastrar |
| GET | /v1/category/search | Listar |
| GET | /v1/category/:id | Consultar |
| PUT | /v1/category/:id | Atualizar |
| DELETE | /v1/category/:id | Excluir |

Os endpoints protegidos exigem um token JWT no cabeçalho Authorization.

## Testes

Os endpoints de usuários e categorias foram testados manualmente com curl e consultas ao MySQL.

Testes automatizados ainda não foram implementados.

## Status

Projeto parcialmente concluído. O módulo de produtos e a documentação Swagger permanecem pendentes.

## Autor

José André Carvalho Lima

## Curso

Geração Tech 4.0
