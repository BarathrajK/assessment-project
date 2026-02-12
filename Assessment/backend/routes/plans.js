const express = require('express');
const Joi = require('joi');
const knex = require('../db/connection');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Validation schemas
const planSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  price: Joi.number().positive().required(),
  features: Joi.array().items(Joi.string()).required(),
  duration: Joi.number().integer().positive().required(),
  active: Joi.boolean().default(true)
});

// Get all plans
router.get('/', async (req, res) => {
  try {
    const plans = await knex('plans')
      .where({ active: true })
      .orderBy('price', 'asc');
    
    // Parse JSONB fields
    const parsedPlans = plans.map(plan => ({
      ...plan,
      features: plan.features ? (typeof plan.features === 'string' ? JSON.parse(plan.features) : plan.features) : []
    }));
    
    res.json(parsedPlans);
  } catch (error) {
    console.error('Error fetching plans:', error);
    res.status(500).json({ error: 'Failed to fetch plans' });
  }
});

// Get plan by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const plan = await knex('plans').where({ id, active: true }).first();
    
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }
    
    // Parse JSONB fields
    const parsedPlan = {
      ...plan,
      features: plan.features ? (typeof plan.features === 'string' ? JSON.parse(plan.features) : plan.features) : []
    };
    
    res.json(parsedPlan);
  } catch (error) {
    console.error('Error fetching plan:', error);
    res.status(500).json({ error: 'Failed to fetch plan' });
  }
});

module.exports = router;

// Admin routes for plan management
router.post('/admin/plans', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { error, value } = planSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const [plan] = await knex('plans')
      .insert({
        name: value.name,
        price: value.price,
        features: JSON.stringify(value.features),
        duration: value.duration,
        active: value.active
      })
      .returning('*');

    // Parse JSONB fields for response
    const parsedPlan = {
      ...plan,
      features: plan.features ? (typeof plan.features === 'string' ? JSON.parse(plan.features) : plan.features) : []
    };

    res.status(201).json(parsedPlan);
  } catch (error) {
    console.error('Error creating plan:', error);
    res.status(500).json({ error: 'Failed to create plan' });
  }
});

router.put('/admin/plans/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { error, value } = planSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const [plan] = await knex('plans')
      .where({ id })
      .update({
        name: value.name,
        price: value.price,
        features: JSON.stringify(value.features),
        duration: value.duration,
        active: value.active
      })
      .returning('*');

    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }

    // Parse JSONB fields for response
    const parsedPlan = {
      ...plan,
      features: plan.features ? (typeof plan.features === 'string' ? JSON.parse(plan.features) : plan.features) : []
    };

    res.json(parsedPlan);
  } catch (error) {
    console.error('Error updating plan:', error);
    res.status(500).json({ error: 'Failed to update plan' });
  }
});

router.delete('/admin/plans/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    const deleted = await knex('plans').where({ id }).del();
    
    if (deleted === 0) {
      return res.status(404).json({ error: 'Plan not found' });
    }

    res.json({ message: 'Plan deleted successfully' });
  } catch (error) {
    console.error('Error deleting plan:', error);
    res.status(500).json({ error: 'Failed to delete plan' });
  }
});
