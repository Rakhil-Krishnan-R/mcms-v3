const { register, login } = require("../services/authService");

async function registerController(req, res) {
    try {
        const result = await register(req.body);
        res.status(201).json(result);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
}

async function loginController(req, res) {
    try {
        const result = await login(req.body);
        res.json(result);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
}

module.exports = { registerController, loginController };
