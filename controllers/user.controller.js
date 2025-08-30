const User = require("../models/user.model");
const {
  userSignupValidationSchema,
  userLoginValidationSchema,
} = require("../lib/validators/user.validator");
const crypto = require("crypto");

exports.getAllUsers = async (req, res) => {
  const users = await User.find({});
  return res.status(200).json(users);
};

exports.handleUserSignup = async (req, res) => {
  const validationResult = await userSignupValidationSchema.safeParseAsync(
    req.body
  );

  if (validationResult.error) {
    return res.status(400).json({ message: validationResult.error.message });
  }

  const { firstName, lastName, email, password } = validationResult.data;
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.createHmac("sha256", salt).update(password).digest("hex");
  try {
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hash,
      salt,
    });
    return res.status(201).json({ data: { id: user._id } });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.handleUserLogin = async (req, res) => {
  const validationResult = await userLoginValidationSchema.safeParseAsync(
    req.body
  );
  if (validationResult.error) {
    return res.status(400).json({ message: validationResult.error.message });
  }
  const { email, password } = validationResult.data;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Email Does Not Exist" });
  }

  user.salt = user.salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .createHmac("sha256", user.salt)
    .update(password)
    .digest("hex");
  if (user.password !== hash) {
    return res.status(400).json({ message: "Invalid Email or Password" });
  }
  return res
    .status(200)
    .json({ message: `Login Successful for ${user.firstName}` });
};
