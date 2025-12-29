const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB error:", err.message);

    // Only crash in strict production environments
    if (process.env.NODE_ENV === "production" && process.env.STRICT_DB === "true") {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
