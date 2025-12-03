/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('topicos_estudo', function(table) {
    table.increments('id').primary();
    table.string('nome_topico').notNullable();
    table.string('area').notNullable();
    table.string('status').notNullable().defaultTo('estudando');
    
    table.integer('usuario_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('usuarios')
      .onDelete('CASCADE');

    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('topicos_estudo');
};