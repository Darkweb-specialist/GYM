const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Plan = require('./models/Plan');

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const seedData = async () => {
    try {
        await User.deleteMany();
        await Plan.deleteMany();

        console.log('Cleared existing data');

        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            name: 'Flex Admin',
            email: 'admin@flexgym.com',
            password: hashedPassword,
            role: 'admin'
        });

        const plans = [
            {
                name: 'Basic',
                description: 'Access to gym equipment during standard hours.',
                durationMonths: 1,
                price: 29.99,
                features: ['Standard Gym Access', 'Locker Room', 'Free Wi-Fi']
            },
            {
                name: 'Pro',
                description: 'Full access including group classes and VIP hours.',
                durationMonths: 6,
                price: 149.99,
                features: ['24/7 Gym Access', 'All Group Classes', 'Free Consultation', 'Guest Pass (1/month)']
            },
            {
                name: 'Elite',
                description: 'The ultimate fitness package with personal training.',
                durationMonths: 12,
                price: 299.99,
                features: ['24/7 Access & All Classes', '2 PT Sessions/Month', 'Nutrition Plan', 'Unlimited Guest Passes', 'Massage Chair Access']
            }
        ];

        await Plan.insertMany(plans);

        console.log('Seed Data Inserted Successfully');
        process.exit();
    } catch (error) {
        console.error('Seed Error:', error);
        process.exit(1);
    }
};

seedData();
