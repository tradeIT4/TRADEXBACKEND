import jwt from "jsonwebtoken";
import Subscriber from "../models/Subscriber.js";

/* ================= TOKEN ================= */
const generateToken = (id) =>
  jwt.sign(
    { id, role: "subscriber" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

/* ================= REGISTER ================= */
export const registerSubscriber = async (req, res) => {
  try {
    const { company, fullname, email, phone, password } = req.body;

    if (!company || !fullname || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const exists = await Subscriber.findOne({ email });
    if (exists) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const subscriber = await Subscriber.create({
      company,
      fullname,
      email,
      phone,
      password,
      status: "pending", // ✅ default
    });

    res.status(201).json({
      id: subscriber._id,
      fullname: subscriber.fullname,
      email: subscriber.email,
      role: subscriber.role,
      status: subscriber.status,
      token: generateToken(subscriber._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Subscriber registration failed",
    });
  }
};

/* ================= LOGIN ================= */
export const loginSubscriber = async (req, res) => {
  try {
    const { email, password } = req.body;

    const subscriber = await Subscriber.findOne({ email });
    if (!subscriber) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    const match = await subscriber.matchPassword(password);
    if (!match) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // ✅ DO NOT BLOCK pending / rejected
    // frontend handles redirect

    res.status(200).json({
      id: subscriber._id,
      fullname: subscriber.fullname,
      email: subscriber.email,
      role: subscriber.role,
      status: subscriber.status, // approved | pending | rejected
      token: generateToken(subscriber._id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Subscriber login failed",
    });
  }
};
