import express from "express";
import Transaction from "../models/Transaction.js";
import jwt from "jsonwebtoken";

const router = express.Router();

function auth(req, res, next) {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
}

router.post("/", auth, async (req, res) => {
    const transaction = await Transaction.create({
        ...req.body,
        userId: req.userId,
    });
    res.json(transaction);
});

router.get("/", auth, async (req, res) => {
    const data = await Transaction.find({ userId: req.userId }).sort({
        createdAt: -1,
    });
    res.json(data);
});

export default router;
