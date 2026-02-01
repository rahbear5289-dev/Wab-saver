const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ MongoDB Error: ${error.message}`);
        console.error(`👉 TIP: Check if your current IP is whitelisted in MongoDB Atlas Network Access.`);
        // process.exit(1); // Don't crash, just log error
        // We can still serve requests, but DB operations will fail
    }
};

connectDB();
