import mongoose from 'mongoose';

const linkSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    name: {
        type: String,
        required: [true, 'Please add a name'],
        trim: true
    },
    url: {
        type: String,
        required: [true, 'Please add a URL'],
        trim: true
    },
    category: {
        type: String,
        default: 'Uncategorized',
        trim: true
    },
    desc: {
        type: String,
        default: 'No description',
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Link', linkSchema);
