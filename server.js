const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Person = require("./models/Person");

// Load environment variables
dotenv.config({ path: "./config/.env" });

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

const app = express();
app.use(express.json());

// Connect to MongoDB (no extra options needed in Mongoose v7+)
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Connection error:", err));

// Example route to check server
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
