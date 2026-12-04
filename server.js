
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Home route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "RBAC User Management API is running",
    data: {}
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);
// 404 
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    data: {}
  });
});

//error middleware
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
