require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const http = require("http");
const { Server } = require("socket.io");
const { connectDB } = require("./config/db");

const authRoutes = require("./routes/auth");
const competitionRoutes = require("./routes/competitions");

const app = express();
app.use(helmet());
app.use(
    cors({
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        credentials: true
    })
);
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

// REST routes
app.use("/api/auth", authRoutes);
app.use("/api/competitions", competitionRoutes);

// HTTP + Socket.IO
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || "http://localhost:5173" }
});

// socket auth-less join for admin personal room (uses JWT on client to derive adminId)
io.on("connection", (socket) => {
    socket.on("admin:join", (adminId) => {
        if (adminId) socket.join(`admin:${adminId}`);
    });
    socket.on("disconnect", () => { });
});

app.set("io", io);

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
    server.listen(PORT, () => console.log(`API listening on :${PORT}`));
});