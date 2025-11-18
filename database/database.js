// db.js
const { Sequelize } = require("sequelize");

// Usando a URL completa do Render (melhor prática: colocar no .env)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

// Testando a conexão
async function testarConexao() {
  try {
    await sequelize.authenticate();
    console.log("✅ Banco conectado com sucesso no Render!");
  } catch (err) {
    console.error("❌ Erro na conexão com o banco:", err);
  }
}

testarConexao();

module.exports = sequelize;
