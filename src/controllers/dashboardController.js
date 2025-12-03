const knex = require("knex")({
  client: "sqlite3",
  connection: { filename: "./src/db/database.sqlite" },
  useNullAsDefault: true
});
const axios = require("axios");

// GET /dashboard
exports.dashboard = async (req, res) => {
  try {
    const usuarioId = req.usuario.id;

    // Promessas em paralelo
    const [topicos, github, piada] = await Promise.all([
      knex("topicos_estudo").where({ usuario_id: usuarioId, status: "estudando" }),
      axios.get("https://api.github.com/users/gabrielMK-web").then(r => r.data),
      axios.get("https://api.chucknorris.io/jokes/random").then(r => r.data)
    ]);

    res.json({
      topicos_estudando: topicos,
      perfil_github: github,
      piada_chuck_norris: piada.value
    });
  } catch (e) {
    res.status(500).json({ erro: e.message });
  }
};
