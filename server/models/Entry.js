const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    date: {
        type: String, // Storing as YYYY-MM-DD or comparable string
        required: true,
    },
    time: {
        type: String, // Storing as HH:mm
        required: true,
    },
    mood: {
        type: String,
        enum: ['happy', 'sad', 'excited', 'angry', 'calm', 'loved'],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    tags: [{
        type: String,
    }],
}, { timestamps: true });

module.exports = mongoose.model('Entry', EntrySchema);
