exports.up = function(knex) {
  return knex.schema.createTable('plans', function(table) {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name').notNullable();
    table.decimal('price', 10, 2).notNullable();
    table.jsonb('features').notNullable();
    table.integer('duration').notNullable(); // duration in days
    table.boolean('active').defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('plans');
};
