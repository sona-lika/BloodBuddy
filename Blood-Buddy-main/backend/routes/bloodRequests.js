const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const BloodRequest = require('../models/BloodRequest');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   POST /api/blood-requests
// @desc    Create a new blood request
// @access  Private
router.post('/', protect, [
  body('patientName').trim().notEmpty().withMessage('Patient name is required'),
  body('bloodGroup').isIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).withMessage('Invalid blood group'),
  body('unitsRequired').isInt({ min: 1 }).withMessage('At least 1 unit is required'),
  body('hospitalAddress').trim().notEmpty().withMessage('Hospital address is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('contactPhone').trim().notEmpty().withMessage('Contact phone is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const bloodRequest = await BloodRequest.create({
      ...req.body,
      requester: req.user._id
    });

    await bloodRequest.populate('requester', 'name email phone');

    res.status(201).json({
      success: true,
      data: bloodRequest
    });
  } catch (error) {
    console.error('Create blood request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/blood-requests
// @desc    Get all blood requests
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { bloodGroup, city, state, status, urgency } = req.query;

    const query = {};
    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (city) query.city = new RegExp(city, 'i');
    if (state) query.state = new RegExp(state, 'i');
    if (status) query.status = status;
    if (urgency) query.urgency = urgency;

    const bloodRequests = await BloodRequest.find(query)
      .populate('requester', 'name email phone')
      .populate('donors.donor', 'name phone bloodGroup location')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      count: bloodRequests.length,
      data: bloodRequests
    });
  } catch (error) {
    console.error('Get blood requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   GET /api/blood-requests/:id
// @desc    Get single blood request
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const bloodRequest = await BloodRequest.findById(req.params.id)
      .populate('requester', 'name email phone')
      .populate('donors.donor', 'name phone bloodGroup location');

    if (!bloodRequest) {
      return res.status(404).json({
        success: false,
        message: 'Blood request not found'
      });
    }

    res.json({
      success: true,
      data: bloodRequest
    });
  } catch (error) {
    console.error('Get blood request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/blood-requests/:id/respond
// @desc    Respond to a blood request (donor accepts)
// @access  Private
router.put('/:id/respond', protect, async (req, res) => {
  try {
    const bloodRequest = await BloodRequest.findById(req.params.id);

    if (!bloodRequest) {
      return res.status(404).json({
        success: false,
        message: 'Blood request not found'
      });
    }

    // Check if user is a donor
    const user = await User.findById(req.user._id);
    if (!user.isDonor) {
      return res.status(400).json({
        success: false,
        message: 'You must be a registered donor to respond'
      });
    }

    // Check if already responded
    const existingResponse = bloodRequest.donors.find(
      d => d.donor.toString() === req.user._id.toString()
    );

    if (existingResponse) {
      return res.status(400).json({
        success: false,
        message: 'You have already responded to this request'
      });
    }

    // Add donor response
    bloodRequest.donors.push({
      donor: req.user._id,
      status: 'Pending'
    });

    await bloodRequest.save();
    await bloodRequest.populate('donors.donor', 'name phone bloodGroup location');

    res.json({
      success: true,
      message: 'Response submitted successfully',
      data: bloodRequest
    });
  } catch (error) {
    console.error('Respond to blood request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   PUT /api/blood-requests/:id/status
// @desc    Update blood request status (requester only)
// @access  Private
router.put('/:id/status', protect, [
  body('status').isIn(['Pending', 'In Progress', 'Fulfilled', 'Cancelled']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const bloodRequest = await BloodRequest.findById(req.params.id);

    if (!bloodRequest) {
      return res.status(404).json({
        success: false,
        message: 'Blood request not found'
      });
    }

    // Check if user is the requester
    if (bloodRequest.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this request'
      });
    }

    bloodRequest.status = req.body.status;
    if (req.body.status === 'Fulfilled') {
      bloodRequest.fulfilledAt = new Date();
    }

    await bloodRequest.save();

    res.json({
      success: true,
      data: bloodRequest
    });
  } catch (error) {
    console.error('Update blood request status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   DELETE /api/blood-requests/:id
// @desc    Delete blood request
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const bloodRequest = await BloodRequest.findById(req.params.id);

    if (!bloodRequest) {
      return res.status(404).json({
        success: false,
        message: 'Blood request not found'
      });
    }

    // Check if user is the requester
    if (bloodRequest.requester.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this request'
      });
    }

    await bloodRequest.deleteOne();

    res.json({
      success: true,
      message: 'Blood request deleted successfully'
    });
  } catch (error) {
    console.error('Delete blood request error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;

