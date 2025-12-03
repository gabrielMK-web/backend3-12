const knex = require("knex")({
  client: "sqlite3",
  connection: { filename: "./src/db/database.sqlite" },
  useNullAsDefault: true
});

// POST /topicos
exports.criarTopico = async (req, res) => {
  try {
    const { nome_topico, area, status } = req.body;
    await knex("topicos_estudo").insert({
      nome_topico,
      area,
      status,
      usuario_id: req.usuario.id
    });
    res.json({ msg: "Tópico criado" });
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};

// GET /topicos
exports.listarTopicos = async (req, res) => {
  try {
    const topicos = await knex("topicos_estudo").where({ usuario_id: req.usuario.id });
    res.json(topicos);
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};

// PUT /topicos/:id
exports.atualizarTopico = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const topico = await knex("topicos_estudo").where({ id }).first();
    if (!topico) return res.status(404).json({ erro: "Tópico não encontrado" });
    if (topico.usuario_id !== req.usuario.id) return res.status(403).json({ erro: "Não autorizado" });

    await knex("topicos_estudo").where({ id }).update({ status });
    res.json({ msg: "Tópico atualizado" });
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};

// DELETE /topicos/:id
exports.deletarTopico = async (req, res) => {
  try {
    const { id } = req.params;

    const topico = await knex("topicos_estudo").where({ id }).first();
    if (!topico) return res.status(404).json({ erro: "Tópico não encontrado" });
    if (topico.usuario_id !== req.usuario.id) return res.status(403).json({ erro: "Não autorizado" });

    await knex("topicos_estudo").where({ id }).del();
    res.json({ msg: "Tópico deletado" });
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};
