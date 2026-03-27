const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
    status: { type: String, enum: ['active', 'expired', 'cancelled'], default: 'active' },
    paymentStatus: { type: String, enum: ['pending', 'completed'], default: 'completed' },
    amountPaid: { type: Number, required: true }
});

module.exports = mongoose.model('Membership', membershipSchema);
