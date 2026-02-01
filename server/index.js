import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import path from 'path';
import authRoutes from './routes/auth.js';
import linksRoutes from './routes/links.js';
import urlsRoutes from './routes/urls.js';
import wabsaverRoutes from './routes/wabsaver.js';

import { clerkMiddleware } from '@clerk/express';

// Load env vars
dotenv.config();

const app = express();
const __dirname = path.resolve();

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:5174'],
    credentials: true
}));
app.use(express.json());

// Clerk middleware (optional - gracefully handles invalid/missing keys)
if (process.env.CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY &&
    !process.env.CLERK_SECRET_KEY.includes('PLACEHOLDER')) {
    try {
        app.use(clerkMiddleware({
            publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
            secretKey: process.env.CLERK_SECRET_KEY
        }));
        console.log('✅ Clerk middleware initialized');
    } catch (error) {
        console.warn('⚠️ Clerk middleware failed to initialize:', error.message);
        console.warn('📝 App will run in public mode without Clerk authentication');
    }
} else {
    console.warn('⚠️ Clerk keys not configured or contain placeholders');
    console.warn('📝 App running in public mode - update server/.env with real Clerk keys to enable authentication');
}

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/links', linksRoutes);
app.use('/api/urls', urlsRoutes);
app.use('/api/wabsaver', wabsaverRoutes);

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running!' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: err.message || 'Server Error'
    });
});

app.use(express.static(path.join(__dirname, "../dist")))

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../dist", "index.html"))
})

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
