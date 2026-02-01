import express from 'express';
import Url from '../models/Url.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes are optional-protected
router.use(protect);

// @route   GET /api/urls
// @desc    Get URLs (all if public, user-specific if logged in)
// @access  Public/Private
router.get('/', async (req, res) => {
    try {
        const query = req.user && req.user._id ? { userId: req.user._id } : {};
        const urls = await Url.find(query).sort({ createdAt: -1 });
        res.json({
            success: true,
            count: urls.length,
            data: urls
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/urls
// @desc    Create a new URL
// @access  Private
router.post('/', async (req, res) => {
    try {
        const { name, url, type, status } = req.body;

        const newUrl = await Url.create({
            userId: req.user ? req.user._id : null,
            name,
            url,
            type: type || 'External',
            status: status || 'Active'
        });

        res.status(201).json({
            success: true,
            message: 'URL created successfully',
            data: newUrl
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/urls/:id
// @desc    Update a URL
// @access  Private
router.put('/:id', async (req, res) => {
    try {
        let url = await Url.findById(req.params.id);

        if (!url) {
            return res.status(404).json({
                success: false,
                message: 'URL not found'
            });
        }

        // Make sure user owns the URL (disabled for public access)
        // if (url.userId.toString() !== req.user._id.toString()) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Not authorized to update this URL'
        //     });
        // }

        url = await Url.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.json({
            success: true,
            message: 'URL updated successfully',
            data: url
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/urls/:id
// @desc    Delete a URL
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const url = await Url.findById(req.params.id);

        if (!url) {
            return res.status(404).json({
                success: false,
                message: 'URL not found'
            });
        }

        // Make sure user owns the URL (disabled for public access)
        // if (url.userId.toString() !== req.user._id.toString()) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Not authorized to delete this URL'
        //     });
        // }

        await url.deleteOne();

        res.json({
            success: true,
            message: 'URL deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
