import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

/* ================= UTIL ================= */

const generateToken = () =>
  jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

/* ================= ADMIN LOGIN ================= */

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password required" });
    }

    // Compare email
    if (email !== process.env.ADMIN_EMAIL) {
      return res
        .status(401)
        .json({ message: "Invalid credentials" });
    }

    // Hash ENV password once (runtime safe)
    const hashedEnvPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    // Compare password
    const isMatch = await bcrypt.compare(
      password,
      hashedEnvPassword
    );

    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid credentials" });
    }

    // Success
    res.json({
      email: process.env.ADMIN_EMAIL,
      role: "admin",
      token: generateToken(),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Admin login failed" });
  }
};
