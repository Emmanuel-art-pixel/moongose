const mongoose = require("mongoose");

// Define Person schema
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Required string
  age: { type: Number }, // Optional number
  favoriteFoods: [String], // Array of strings
});

// Export Person model
module.exports = mongoose.model("Person", PersonSchema);
