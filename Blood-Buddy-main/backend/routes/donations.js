const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const auth = require('../middleware/auth');
const BloodDonation = require('../models/BloodDonation');
const { validationResult } = require('express-validator');

// @route   GET /api/donations
// @desc    List donor registrations (paginated)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = Math.min(parseInt(req.query.limit, 10) || 25, 100);
        const skip = (page - 1) * limit;

        const [donors, total] = await Promise.all([
            BloodDonation.find()
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .select('-healthDeclaration -location -__v'),
            BloodDonation.countDocuments()
        ]);

        res.json({ success: true, total, page, limit, donors });
    } catch (err) {
        console.error('Error listing donations:', err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/donations
// @desc    Register as a blood donor
// @access  Public
router.post('/', [
    check('personalInfo.fullName', 'Full name is required').not().isEmpty(),
    check('personalInfo.age', 'Age must be between 18 and 65').isInt({ min: 18, max: 65 }),
    check('personalInfo.gender', 'Valid gender is required').isIn(['male', 'female', 'other']),
    check('bloodInfo.bloodGroup', 'Valid blood group is required').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
    check('contactDetails.phone', 'Valid phone number is required').not().isEmpty(),
    check('contactDetails.city', 'City is required').not().isEmpty(),
    check('contactDetails.address', 'Address is required').not().isEmpty(),
    check('healthDeclaration.isHealthy', 'Health declaration is required').isBoolean(),
    check('healthDeclaration.hasConsented', 'Consent is required').isBoolean()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const {
            personalInfo,
            bloodInfo,
            contactDetails,
            healthDeclaration
        } = req.body;

        // Create new blood donation record
        const donation = new BloodDonation({
            personalInfo,
            bloodInfo,
            contactDetails,
            healthDeclaration
        });

        // If user is authenticated, link the donation to their account
        if (req.user) {
            donation.userId = req.user.id;
        }

        await donation.save();

        res.json({
            success: true,
            message: 'Blood donation registration successful',
            donation
        });
    } catch (err) {
        console.error('Error in donation registration:', err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/donations/search
// @desc    Search for blood donors
// @access  Public
router.get('/search', [
    check('bloodGroup', 'Blood group is required').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
    check('city', 'City is required').not().isEmpty()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const { bloodGroup, city } = req.query;

        const donors = await BloodDonation.find({
            'bloodInfo.bloodGroup': bloodGroup,
            'contactDetails.city': { $regex: new RegExp(city, 'i') },
            'status': 'available'
        }).select('-healthDeclaration -location -__v');

        res.json(donors);
    } catch (err) {
        console.error('Error searching donors:', err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/donations/:id
// @desc    Update donor availability status
// @access  Private
// use auth.protect middleware exported from middleware/auth.js
router.put('/:id', auth.protect, async (req, res) => {
    try {
        const donation = await BloodDonation.findById(req.params.id);
        
        if (!donation) {
            return res.status(404).json({ msg: 'Donation record not found' });
        }

        // Make sure user owns the donation record
        if (donation.userId && donation.userId.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        donation.status = req.body.status;
        await donation.save();

        res.json(donation);
    } catch (err) {
        console.error('Error updating donation status:', err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
