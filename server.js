const fs = require("fs");
const mongoose = require("mongoose");
const app = require("./app");

// Load local .env if present (never committed to git)
if (fs.existsSync("./.env")) {
    process.loadEnvFile("./.env");
}

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;
const PORT = process.env.PORT || 5000;

const connectDB = async () => {
    if (!MONGO_URI) {
        console.warn("MONGO_URI is not set; skipping MongoDB connection");
        return;
    }
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Successful connection to MongoDB");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
    }
};

connectDB();

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
