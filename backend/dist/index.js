import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.js";
import aiRoutes from "./routes/ai.js";
import paymentRoutes from "./routes/payment.js";
import cors from "cors";
import Razorpay from "razorpay";
import axios from "axios";
// Keep-alive ping for free Render hosting. Only runs when KEEP_ALIVE_URL is set
// (e.g. https://ai-career-backend-q7xn.onrender.com) so local dev stays quiet.
const keepAliveUrl = process.env.KEEP_ALIVE_URL;
const interval = 10 * 60 * 1000; // Render sleeps after ~15 min idle
if (keepAliveUrl) {
    setInterval(() => {
        axios
            .get(`${keepAliveUrl}/health`)
            .then(() => console.log("keep-alive ok"))
            .catch((error) => console.error(`Keep-alive error: ${error.message}`));
    }, interval);
}
connectDB()
    .then(() => console.log("DB connected"))
    .catch(() => process.exit(1));
export const instance = new Razorpay({
    key_id: process.env.Razorpay_Key,
    key_secret: process.env.Razorpay_Secret,
});
const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.get("/", (_req, res) => {
    res.send("API is running");
});
app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});
app.use("/api/user", userRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/payment", paymentRoutes);
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
