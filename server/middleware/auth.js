import { getAuth } from '@clerk/express';
import User from '../models/User.js';

// Protect routes - verify Clerk session
export const protect = async (req, res, next) => {
    const { userId } = getAuth(req);

    if (!userId) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized to access this route'
        });
    }

    try {
        // Optionally, you can still fetch or sync the user with your local DB
        // For now, we'll just attach the clerk userId to req.user for compatibility
        req.user = { id: userId, clerkId: userId };

        // If you want to keep using the local User model, you'd find by clerkId here
        // const user = await User.findOne({ clerkId: userId });
        // if (user) req.user = user;

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized to access this route'
        });
    }
};
