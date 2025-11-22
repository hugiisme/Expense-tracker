import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, password } = req.body;
        if (!name || !password)
            return res.status(400).json({ message: "Chưa nhập đủ" });

        // Kiểm tra user đã tồn tại chưa
        const exists = await User.findOne({ name });
        if (exists)
            return res.status(400).json({ message: "Người dùng đã tồn tại" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({ name, password: hashed });
        return res.json({ message: "Người dùng đã đăng nhập: ", user });
    } catch (err) {
        console.error("Register error:", err);
        return res
            .status(500)
            .json({ message: "Server error", error: err.message });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { name, password } = req.body;
        if (!name || !password)
            return res.status(400).json({ message: "Chưa nhập đủ" });

        const user = await User.findOne({ name });
        if (!user)
            return res
                .status(400)
                .json({ message: "Không tìm thấy người dùng" });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: "Sai mật khẩu" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        return res.json({ token, user });
    } catch (err) {
        console.error("Login error:", err);
        return res
            .status(500)
            .json({ message: "Server error", error: err.message });
    }
});

export default router;
