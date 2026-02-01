import { getAuth } from '@clerk/express';
import User from '../models/User.js';

// Protect routes - verify Clerk session (now optional/non-blocking)
export const protect = async (req, res, next) => {
    const { userId } = getAuth(req);

    try {
        if (userId) {
            // Find user in DB by clerkId
            let user = await User.findOne({ clerkId: userId });

            if (user) {
                req.user = user;
            } else {
                // If user doesn't exist in DB yet, create a temporary object or handle as public
                // For now, let's just use the clerkId
                req.user = { _id: null, clerkId: userId };
            }
        }

        // Always proceed to the next middleware/route
        next();
    } catch (error) {
        // Even on error, we proceed
        next();
    }
};
