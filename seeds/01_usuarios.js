const knex = require("knex")({
  client: "sqlite3",
  connection: {
    filename: "./src/db/database.sqlite"
  },
  useNullAsDefault: true
});

const bcrypt = require("bcrypt");

exports.seed = async function () {
  // limpa tabela
  await knex("usuarios").del();

  // insere usuário de teste
  const senha_hash = await bcrypt.hash("123456", 10);

  await knex("usuarios").insert([
    { id: 1, email: "gabriel@test.com", senha_hash },
    { id: 2, email: "teste2@test.com", senha_hash }
  ]);

  console.log("Seed de usuários criada!");
};
