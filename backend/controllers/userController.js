import jwt from "jsonwebtoken";
import User from "../Models/userModel.js";
import bcrypt from "bcrypt";

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const register = async (req, res) => {
  console.log("Body received:", req.body);
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });

    if (exists)
      return res.status(400).json({
        success: false,

        message: "User already exists",
      });

    if (password.length < 8)
      return res.status(400).json({
        success: false,

        message: "Password must be at least 8 characters",
      });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashed,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(401).json({
        success: false,

        message: "Invalid email or password",
      });

    if (!user.password) {
      return res.status(400).json({
        error:
          "This account uses LinkedIn login. Please sign in with LinkedIn.",
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(401).json({
        success: false,

        message: "Invalid email or password",
      });

    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
