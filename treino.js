const express = require("express");
const app = express();
const port = 4000;
require("dotenv").config();

const connectar = require("./database/database"); // sua instância Sequelize

// Importa models
const Paginas  = require("./livros/pagina_livro");
const Livros = require("./livros/livros");
const Categoria = require("./categoria/categoria");
const Admin = require("./admin/banco_admin");
const Usuario = require("./usuarios/banco_usuario");
const Emprestimo = require("./emprestimos/emprestimo");

// Sincroniza tabelas
connectar.sync()
  .then(() => {
    console.log("✅ Tabelas criadas/sincronizadas com sucesso!");
  })
  .catch((err) => {
    console.error("❌ Erro ao criar tabelas:", err);
  });

const bodyParser = require("body-parser");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));

const session = require("express-session");
app.use(session({
  secret: "dkjddejdjdjdjjd",
  cookie: { maxAge: 3600000 }
}));

// Rotas
const router_usuario = require("./usuarios/codigo_usuario");
const rota_admin = require("./admin/codigo_admin");

app.use("/", router_usuario);
app.use("/", rota_admin);

app.get("/", (req, res) => {
  res.render("usuario/login");
});

app.listen(port, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
