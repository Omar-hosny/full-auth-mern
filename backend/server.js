import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connectDB.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.route.js";

// Load environment variables
dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json()); // allows us to parse incoming requests:req.body
app.use(express.urlencoded({ extended: true })); // allows us to parse incoming form data
app.use(cookieParser()); // allows us to parse incoming cookies

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});
