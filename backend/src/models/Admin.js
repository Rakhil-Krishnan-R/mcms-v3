const { Schema, model } = require("mongoose");

const AdminSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = model("Admin", AdminSchema);
