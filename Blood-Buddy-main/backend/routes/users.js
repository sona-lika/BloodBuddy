const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, [
  body('name').optional().trim().notEmpty(),
  body('email').optional().isEmail(),
  body('phone').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, phone, bloodGroup, location, isDonor, isVolunteer } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(bloodGroup && { bloodGroup }),
        ...(location && { location }),
        ...(isDonor !== undefined && { isDonor }),
        ...(isVolunteer !== undefined && { isVolunteer })
      },
      {
        new: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        bloodGroup: user.bloodGroup,
        location: user.location,
        isDonor: user.isDonor,
        isVolunteer: user.isVolunteer
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/users/donors
// @desc    Get all available donors
// @access  Public
router.get('/donors', async (req, res) => {
  try {
    const { bloodGroup, city, state } = req.query;

    const query = { isDonor: true, isAvailable: true };
    if (bloodGroup) {
      query.bloodGroup = bloodGroup;
    }
    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }
    if (state) {
      query['location.state'] = new RegExp(state, 'i');
    }

    const donors = await User.find(query)
      .select('name bloodGroup location phone isAvailable')
      .limit(100);

    res.json({
      success: true,
      count: donors.length,
      donors
    });
  } catch (error) {
    console.error('Get donors error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/users/donors/:bloodGroup
// @desc    Get donors by blood group
// @access  Public
router.get('/donors/:bloodGroup', async (req, res) => {
  try {
    const { bloodGroup } = req.params;
    const { city, state } = req.query;

    const query = {
      isDonor: true,
      isAvailable: true,
      bloodGroup: bloodGroup.toUpperCase()
    };

    if (city) {
      query['location.city'] = new RegExp(city, 'i');
    }
    if (state) {
      query['location.state'] = new RegExp(state, 'i');
    }

    const donors = await User.find(query)
      .select('name bloodGroup location phone isAvailable')
      .limit(50);

    res.json({
      success: true,
      count: donors.length,
      donors
    });
  } catch (error) {
    console.error('Get donors by blood group error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;

