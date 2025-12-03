const knex = require("knex")({
  client: "sqlite3",
  connection: { filename: "./src/db/database.sqlite" },
  useNullAsDefault: true
});
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// POST /usuarios/cadastro
exports.cadastro = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Verifica se usuário já existe
    const existente = await knex("usuarios").where({ email }).first();
    if (existente) return res.status(400).json({ erro: "Usuário já existe" });

    const hash = await bcrypt.hash(senha, 10);
    await knex("usuarios").insert({ email, senha_hash: hash });

    res.json({ msg: "Usuário criado com sucesso" });
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};

// POST /usuarios/login
exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    const user = await knex("usuarios").where({ email }).first();
    if (!user) return res.status(400).json({ erro: "Usuário não encontrado" });

    const match = await bcrypt.compare(senha, user.senha_hash);
    if (!match) return res.status(400).json({ erro: "Senha incorreta" });

    const token = jwt.sign({ id: user.id, email: user.email }, "segredo");
    res.json({ token });
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};
