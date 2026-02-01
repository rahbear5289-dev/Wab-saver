import mongoose from 'mongoose';

const connectDB = async () => {
    // Check if MongoDB URI is configured and valid
    if (!process.env.MONGODB_URI ||
        process.env.MONGODB_URI.includes('username:password') ||
        process.env.MONGODB_URI === 'undefined') {
        console.warn('⚠️ MongoDB URI not configured or contains placeholders');
        console.warn('📝 App running without database - update server/.env with real MongoDB URI to enable data persistence');
        return;
    }

    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ MongoDB Error: ${error.message}`);
        console.error(`👉 TIP: Check if your current IP is whitelisted in MongoDB Atlas Network Access.`);
        console.warn('📝 App will continue running without database connection');
        // Don't exit - allow server to run in degraded mode
    }
};

export default connectDB;
