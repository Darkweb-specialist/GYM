const express = require('express');
const router = express.Router();
const Plan = require('../models/Plan');
const User = require('../models/User');
const Membership = require('../models/Membership');
const { protect, admin } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(admin);

// Plans
router.get('/plans', async (req, res) => {
    const plans = await Plan.find();
    res.json(plans);
});

router.post('/plans', async (req, res) => {
    const plan = await Plan.create(req.body);
    res.status(201).json(plan);
});

router.put('/plans/:id', async (req, res) => {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(plan);
});

router.delete('/plans/:id', async (req, res) => {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ message: 'Plan removed' });
});

// Users
router.get('/users', async (req, res) => {
    const users = await User.find({ role: 'user' }).select('-password');
    res.json(users);
});

// Memberships
router.get('/memberships', async (req, res) => {
    const memberships = await Membership.find().populate('user', 'name email').populate('plan', 'name price');
    res.json(memberships);
});

// Analytics Dashboard
router.get('/dashboard', async (req, res) => {
    const totalMembers = await User.countDocuments({ role: 'user' });
    const memberships = await Membership.find();
    const totalRevenue = memberships.reduce((acc, curr) => acc + curr.amountPaid, 0);
    const totalPlans = await Plan.countDocuments();
    const recentMemberships = await Membership.find().populate('user', 'name').populate('plan', 'name').sort('-startDate').limit(5);

    res.json({ title: 'Analytics', totalMembers, totalRevenue, totalPlans, recentMemberships });
});

module.exports = router;
