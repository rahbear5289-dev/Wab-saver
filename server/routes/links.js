import express from 'express';
import Link from '../models/Link.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes are optional-protected
router.use(protect);

// @route   GET /api/links
// @desc    Get links (all if public, user-specific if logged in)
// @access  Public/Private
router.get('/', async (req, res) => {
    try {
        const query = req.user && req.user._id ? { userId: req.user._id } : {};
        const links = await Link.find(query).sort({ createdAt: -1 });
        res.json({
            success: true,
            count: links.length,
            data: links
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/links
// @desc    Create a new link
// @access  Private
router.post('/', async (req, res) => {
    try {
        const { name, url, category, desc } = req.body;

        const link = await Link.create({
            userId: req.user ? req.user._id : null,
            name,
            url,
            category: category || 'Uncategorized',
            desc: desc || 'No description'
        });

        res.status(201).json({
            success: true,
            message: 'Link created successfully',
            data: link
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/links/:id
// @desc    Update a link
// @access  Private
router.put('/:id', async (req, res) => {
    try {
        let link = await Link.findById(req.params.id);

        if (!link) {
            return res.status(404).json({
                success: false,
                message: 'Link not found'
            });
        }

        // Make sure user owns the link (disabled for public access)
        // if (link.userId.toString() !== req.user._id.toString()) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Not authorized to update this link'
        //     });
        // }

        link = await Link.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.json({
            success: true,
            message: 'Link updated successfully',
            data: link
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/links/:id
// @desc    Delete a link
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const link = await Link.findById(req.params.id);

        if (!link) {
            return res.status(404).json({
                success: false,
                message: 'Link not found'
            });
        }

        // Make sure user owns the link (disabled for public access)
        // if (link.userId.toString() !== req.user._id.toString()) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Not authorized to delete this link'
        //     });
        // }

        await link.deleteOne();

        res.json({
            success: true,
            message: 'Link deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
