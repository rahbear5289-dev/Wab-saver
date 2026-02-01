import mongoose from 'mongoose';

const wabSaverSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    url: {
        type: String,
        required: [true, 'Please add a URL'],
        trim: true
    },
    category: {
        type: String,
        default: 'Saved',
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('WabSaver', wabSaverSchema);
