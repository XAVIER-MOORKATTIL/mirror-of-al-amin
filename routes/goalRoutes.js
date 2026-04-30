const express = require('express');
const router = express.Router();
const Goal = require('../models/Goal');

// POST: Create a new Goal (The Act of Intention)
router.post('/create', async (req, res) => {
    try {
        const newGoal = new Goal(req.body);
        const savedGoal = await newGoal.save();
        res.status(201).json(savedGoal);
    } catch (err) {
        res.status(400).json({ message: "Action failed: Check your sincerity/syntax." });
    }
});

// GET: View all Goals (The Public Record)
router.get('/all', async (req, res) => {
    try {
        const goals = await Goal.find();
        res.status(200).json(goals);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;