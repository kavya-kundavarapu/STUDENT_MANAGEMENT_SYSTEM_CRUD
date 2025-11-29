// server.js - Entry point for backend
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(cors()); // allow browser requests from other origins (frontend)
app.use(express.json()); // parse JSON body (req.body)

// Connect to MongoDB using MONGO_URI from .env
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/student";
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("DB Error:", err.message));

// mount student routes at /api/students
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
