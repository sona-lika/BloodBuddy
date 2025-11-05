const express = require('express');
const router = express.Router();
const Volunteer = require('../models/Volunteer');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/volunteers
// @desc    Get all volunteers
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { bloodGroup, city, state } = req.query;

    const query = { isActive: true };
    if (bloodGroup) {
      query.bloodGroup = bloodGroup;
    }
    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }
    if (state) {
      query['location.state'] = new RegExp(state, 'i');
    }

    const volunteers = await Volunteer.find(query)
      .populate('user', 'name email phone')
      .sort({ donationsCount: -1 });

    res.json({
      success: true,
      count: volunteers.length,
      data: volunteers
    });
  } catch (error) {
    console.error('Get volunteers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/volunteers
// @desc    Register as a volunteer
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user.bloodGroup || !user.location || !user.location.city || !user.location.state) {
      return res.status(400).json({
        success: false,
        message: 'Please complete your profile (blood group and location) before registering as volunteer'
      });
    }

    // Check if already a volunteer
    const existingVolunteer = await Volunteer.findOne({ user: req.user._id });
    if (existingVolunteer) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered as a volunteer'
      });
    }

    const volunteer = await Volunteer.create({
      user: req.user._id,
      name: user.name,
      location: user.location,
      bloodGroup: user.bloodGroup
    });

    // Update user
    user.isVolunteer = true;
    await user.save();

    await volunteer.populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Registered as volunteer successfully',
      data: volunteer
    });
  } catch (error) {
    console.error('Register volunteer error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;

