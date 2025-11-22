import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        title: String,
        amount: Number,
        type: { type: String, enum: ["income", "expense"] },
    },
    { timestamps: true }
);

export default mongoose.model("Transaction", TransactionSchema);
