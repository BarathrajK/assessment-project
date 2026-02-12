exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('plans').del();

  // Inserts seed entries
  await knex('plans').insert([
    {
      id: knex.raw('gen_random_uuid()'),
      name: 'Basic',
      price: 9.99,
      features: JSON.stringify([
        'Up to 10 projects',
        'Basic support',
        '1GB storage',
        'Analytics dashboard'
      ]),
      duration: 30,
      active: true
    },
    {
      id: knex.raw('gen_random_uuid()'),
      name: 'Professional',
      price: 29.99,
      features: JSON.stringify([
        'Unlimited projects',
        'Priority support',
        '10GB storage',
        'Advanced analytics',
        'Team collaboration',
        'API access'
      ]),
      duration: 30,
      active: true
    },
    {
      id: knex.raw('gen_random_uuid()'),
      name: 'Enterprise',
      price: 99.99,
      features: JSON.stringify([
        'Unlimited everything',
        '24/7 dedicated support',
        'Unlimited storage',
        'Custom analytics',
        'Advanced team features',
        'Full API access',
        'Custom integrations',
        'SLA guarantee'
      ]),
      duration: 30,
      active: true
    },
    {
      id: knex.raw('gen_random_uuid()'),
      name: 'Starter',
      price: 4.99,
      features: JSON.stringify([
        'Up to 3 projects',
        'Email support',
        '500MB storage',
        'Basic analytics'
      ]),
      duration: 30,
      active: true
    }
  ]);
};
