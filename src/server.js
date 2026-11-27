require('dotenv').config();

const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3000;

// Inicia o servidor após verificar a conexão com o banco
async function startServer() {
  try {
    await sequelize.authenticate();

    console.log('Conexão com MySQL estabelecida com sucesso!');

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('Erro ao conectar com o MySQL:', error.message);
    process.exit(1);
  }
}

startServer();
