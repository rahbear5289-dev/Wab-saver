import express from 'express';
import WabSaver from '../models/WabSaver.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes are optional-protected
router.use(protect);

// @route   GET /api/wabsaver
// @desc    Get items (all if public, user-specific if logged in)
// @access  Public/Private
router.get('/', async (req, res) => {
    try {
        const query = req.user && req.user._id ? { userId: req.user._id } : {};
        const items = await WabSaver.find(query).sort({ createdAt: -1 });
        res.json({
            success: true,
            count: items.length,
            data: items
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   POST /api/wabsaver
// @desc    Create a new saved item
// @access  Private
router.post('/', async (req, res) => {
    try {
        const { title, url, category } = req.body;

        const item = await WabSaver.create({
            userId: req.user ? req.user._id : null,
            title,
            url,
            category: category || 'Saved'
        });

        res.status(201).json({
            success: true,
            message: 'Item saved successfully',
            data: item
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   PUT /api/wabsaver/:id
// @desc    Update a saved item
// @access  Private
router.put('/:id', async (req, res) => {
    try {
        let item = await WabSaver.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Item not found'
            });
        }

        // Make sure user owns the item (disabled for public access)
        // if (item.userId.toString() !== req.user._id.toString()) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Not authorized to update this item'
        //     });
        // }

        item = await WabSaver.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.json({
            success: true,
            message: 'Item updated successfully',
            data: item
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// @route   DELETE /api/wabsaver/:id
// @desc    Delete a saved item
// @access  Private
router.delete('/:id', async (req, res) => {
    try {
        const item = await WabSaver.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: 'Item not found'
            });
        }

        // Make sure user owns the item (disabled for public access)
        // if (item.userId.toString() !== req.user._id.toString()) {
        //     return res.status(401).json({
        //         success: false,
        //         message: 'Not authorized to delete this item'
        //     });
        // }

        await item.deleteOne();

        res.json({
            success: true,
            message: 'Item deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
