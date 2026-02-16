import jwt from "jsonwebtoken";
import Subscriber from "../models/Subscriber.js";

export default async function protectSubscriber(req, res, next) {
  try {
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.split(" ")[1] : null;

    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "subscriber") {
      return res.status(403).json({ message: "Subscriber access only" });
    }

    const subscriber = await Subscriber.findById(decoded.id).select("-password");
    if (!subscriber) return res.status(401).json({ message: "Invalid token" });

    req.subscriber = subscriber;
    next();
  } catch (e) {
    return res.status(401).json({ message: "Invalid token" });
  }
}
