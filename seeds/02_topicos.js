const knex = require("knex")({
  client: "sqlite3",
  connection: {
    filename: "./src/db/database.sqlite"
  },
  useNullAsDefault: true
});

exports.seed = async function () {
  // limpa tabela
  await knex("topicos_estudo").del();

  // insere tópicos de teste
  await knex("topicos_estudo").insert([
    { id: 1, nome_topico: "Node.js", area: "Backend", status: "estudando", usuario_id: 1 },
    { id: 2, nome_topico: "JavaScript", area: "Frontend", status: "planejando", usuario_id: 1 },
    { id: 3, nome_topico: "React", area: "Frontend", status: "estudando", usuario_id: 2 }
  ]);

  console.log("Seed de tópicos criada!");
};
