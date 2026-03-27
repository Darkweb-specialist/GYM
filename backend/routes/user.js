const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Plan = require('../models/Plan');
const Membership = require('../models/Membership');
const { protect } = require('../middlewares/authMiddleware');

// Get all available plans
router.get('/plans', async (req, res) => {
    try {
        const plans = await Plan.find();
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Require Auth
router.use(protect);

// Get Profile
router.get('/profile', async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get My Memberships
router.get('/memberships', async (req, res) => {
    try {
        const memberships = await Membership.find({ user: req.user.id }).populate('plan');
        res.json(memberships);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Join Plan
router.post('/join-plan', async (req, res) => {
    const { planId } = req.body;
    try {
        const plan = await Plan.findById(planId);
        if (!plan) return res.status(404).json({ message: 'Plan not found' });

        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + plan.durationMonths);

        const membership = await Membership.create({
            user: req.user.id,
            plan: plan._id,
            endDate,
            amountPaid: plan.price
        });

        res.status(201).json(membership);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
