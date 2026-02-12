const express = require('express');
const { v4: uuidv4 } = require('uuid');
const Joi = require('joi');
const knex = require('../db/connection');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Subscribe to a plan
router.post('/subscribe/:planId', authenticateToken, async (req, res) => {
  try {
    const { planId } = req.params;
    const userId = req.user.id;

    // Check if plan exists
    const plan = await knex('plans').where({ id: planId, active: true }).first();
    if (!plan) {
      return res.status(404).json({ error: 'Plan not found' });
    }

    // Check if user already has an active subscription
    const existingSubscription = await knex('subscriptions')
      .where({ 
        user_id: userId, 
        status: 'active' 
      })
      .where('end_date', '>', new Date())
      .first();

    if (existingSubscription) {
      return res.status(400).json({ error: 'User already has an active subscription' });
    }

    // Create subscription
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + plan.duration);

    const [subscription] = await knex('subscriptions')
      .insert({
        id: uuidv4(),
        user_id: userId,
        plan_id: planId,
        start_date: startDate,
        end_date: endDate,
        status: 'active'
      })
      .returning('*');

    res.status(201).json({
      message: 'Subscription created successfully',
      subscription
    });
  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({ error: 'Failed to create subscription' });
  }
});

// Get user's current subscription
router.get('/my-subscription', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const subscription = await knex('subscriptions')
      .select(
        'subscriptions.*',
        'plans.name as plan_name',
        'plans.price as plan_price',
        'plans.features as plan_features',
        'plans.duration as plan_duration'
      )
      .join('plans', 'subscriptions.plan_id', 'plans.id')
      .where('subscriptions.user_id', userId)
      .where('subscriptions.status', 'active')
      .where('subscriptions.end_date', '>', new Date())
      .first();

    if (!subscription) {
      return res.json({ subscription: null });
    }

    // Parse JSONB fields
    const parsedSubscription = {
      ...subscription,
      plan_features: subscription.plan_features ? (typeof subscription.plan_features === 'string' ? JSON.parse(subscription.plan_features) : subscription.plan_features) : []
    };

    res.json({ subscription: parsedSubscription });
  } catch (error) {
    console.error('Error fetching subscription:', error);
    res.status(500).json({ error: 'Failed to fetch subscription' });
  }
});

// Get all subscriptions (admin only)
router.get('/admin/subscriptions', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const subscriptions = await knex('subscriptions')
      .select(
        'subscriptions.*',
        'users.name as user_name',
        'users.email as user_email',
        'plans.name as plan_name',
        'plans.price as plan_price'
      )
      .join('users', 'subscriptions.user_id', 'users.id')
      .join('plans', 'subscriptions.plan_id', 'plans.id')
      .orderBy('subscriptions.created_at', 'desc');

    res.json(subscriptions);
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    res.status(500).json({ error: 'Failed to fetch subscriptions' });
  }
});

// Cancel subscription
router.post('/cancel/:subscriptionId', authenticateToken, async (req, res) => {
  try {
    const { subscriptionId } = req.params;
    const userId = req.user.id;

    const subscription = await knex('subscriptions')
      .where({ 
        id: subscriptionId, 
        user_id: userId 
      })
      .first();

    if (!subscription) {
      return res.status(404).json({ error: 'Subscription not found' });
    }

    if (subscription.status !== 'active') {
      return res.status(400).json({ error: 'Subscription is not active' });
    }

    await knex('subscriptions')
      .where({ id: subscriptionId })
      .update({ status: 'cancelled' });

    res.json({ message: 'Subscription cancelled successfully' });
  } catch (error) {
    console.error('Cancellation error:', error);
    res.status(500).json({ error: 'Failed to cancel subscription' });
  }
});

module.exports = router;
