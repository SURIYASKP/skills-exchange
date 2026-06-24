const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users (with optional search)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { search, category, skill } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { 'teachSkills.name': { $regex: search, $options: 'i' } },
        { 'learnSkills.name': { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      query['teachSkills.category'] = category;
    }

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });

    res.json({ users, count: users.length });
  } catch (error) {
    console.error('Get users error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/me
// @desc    Get current logged-in user profile
// @access  Private
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/profile
// @desc    Update current user profile
// @access  Private
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, bio, city, teachSkills, learnSkills, contactEmail, phone, isAvailable } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.userId,
      {
        $set: {
          name: name || undefined,
          bio: bio !== undefined ? bio : undefined,
          city: city !== undefined ? city : undefined,
          teachSkills: teachSkills || undefined,
          learnSkills: learnSkills || undefined,
          contactEmail: contactEmail !== undefined ? contactEmail : undefined,
          phone: phone !== undefined ? phone : undefined,
          isAvailable: isAvailable !== undefined ? isAvailable : undefined
        }
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) return res.status(404).json({ message: 'User not found' });

    res.json({ message: 'Profile updated successfully!', user: updatedUser });
  } catch (error) {
    console.error('Update profile error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
