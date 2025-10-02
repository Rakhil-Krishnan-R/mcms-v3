const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

async function register({ name, email, password }) {
    const exists = await Admin.findOne({ email });
    if (exists) throw new Error("Email already registered");

    const hash = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ name, email, password: hash });
    const token = signToken(admin);
    return { admin: sanitize(admin), token };
}

async function login({ email, password }) {
    const admin = await Admin.findOne({ email });
    if (!admin) throw new Error("Invalid credentials");
    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) throw new Error("Invalid credentials");
    const token = signToken(admin);
    return { admin: sanitize(admin), token };
}

function signToken(admin) {
    return jwt.sign(
        { id: admin._id.toString(), email: admin.email },
        process.env.JWT_SECRET || "fallbacksecret",
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );
}

function sanitize(admin) {
    return { id: admin._id.toString(), name: admin.name, email: admin.email };
}

module.exports = { register, login };
