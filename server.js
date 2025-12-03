const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const app = express();
app.use(express.json());

// Segurança
app.use(helmet());
app.use(cors());

// Rotas
const usuarioRoutes = require("./src/routes/usuarioRoutes");
const topicoRoutes = require("./src/routes/topicoRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

// Rotas públicas
app.use("/usuarios", usuarioRoutes);

// Rotas privadas (serão protegidas depois)
app.use("/topicos", topicoRoutes);
app.use("/dashboard", dashboardRoutes);

// Porta fixa e simples
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
