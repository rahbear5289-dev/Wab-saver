import mongoose from 'mongoose';

const urlSchema = new mongoose.Schema({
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
    type: {
        type: String,
        enum: ['External', 'Internal', 'API'],
        default: 'External'
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Url', urlSchema);
