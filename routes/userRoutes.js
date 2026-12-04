
const express = require("express");
const router = express.Router();

const {
  getMyProfile,
  updateMyProfile,
  getAllUsers,
  deleteUser
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All routes below require login
router.use(authMiddleware);

// User can view own profile
router.get("/me", getMyProfile);

// User can update own profile
router.put("/me", updateMyProfile);

// Admin can view all users
router.get(
  "/",
  roleMiddleware("admin"),
  getAllUsers
);

// Admin can delete a user
router.delete(
  "/:id",
  roleMiddleware("admin"),
  deleteUser
);

module.exports = router;
