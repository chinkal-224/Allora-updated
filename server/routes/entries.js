const router = require('express').Router();
const Entry = require('../models/Entry');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        res.status(400).json({ message: 'Token is not valid' });
    }
};

// GET all entries for logged in user
router.get('/', auth, async (req, res) => {
    try {
        const entries = await Entry.find({ userId: req.user.id }).sort({ createdAt: -1 });
        res.json(entries);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST new entry
router.post('/', auth, async (req, res) => {
    try {
        const { mood, content, date, time, tags } = req.body;
        const newEntry = new Entry({
            userId: req.user.id,
            mood,
            content,
            date,
            time,
            tags
        });
        const savedEntry = await newEntry.save();
        res.json(savedEntry);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT (Update) entry
router.put('/:id', auth, async (req, res) => {
    try {
        const { mood, content, date, time, tags } = req.body;
        let entry = await Entry.findOne({ _id: req.params.id, userId: req.user.id });

        if (!entry) return res.status(404).json({ message: 'Entry not found' });

        entry.mood = mood || entry.mood;
        entry.content = content || entry.content;
        entry.date = date || entry.date;
        entry.time = time || entry.time;
        entry.tags = tags || entry.tags;

        await entry.save();
        res.json(entry);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE entry
router.delete('/:id', auth, async (req, res) => {
    try {
        const entry = await Entry.findOne({ _id: req.params.id, userId: req.user.id });
        if (!entry) return res.status(404).json({ message: 'Entry not found' });

        await entry.deleteOne();
        res.json({ message: 'Entry deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
