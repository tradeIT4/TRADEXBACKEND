import jwt from "jsonwebtoken";

/* ================= UTIL ================= */

const generateToken = (id) =>
  jwt.sign(
    { id, role: "admin" },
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

    // Validate admin credentials directly from environment variables
    if (
      !process.env.ADMIN_EMAIL ||
      !process.env.ADMIN_PASSWORD ||
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Success
    res.json({
      email: process.env.ADMIN_EMAIL,
      role: "admin",
      token: generateToken("admin"),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Admin login failed" });
  }
};
