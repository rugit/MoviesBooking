const express = require("express");
const {
  getAllUsers,
  handleUserSignup,
  handleUserLogin,
} = require("../controllers/user.controller");
const router = express.Router();

router.get("/", getAllUsers);
router.post("/signup", handleUserSignup);
router.post("/signin", handleUserLogin);

module.exports = router;
