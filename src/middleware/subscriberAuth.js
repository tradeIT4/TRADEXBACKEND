import jwt from "jsonwebtoken";
import Subscriber from "../models/Subscriber.js";

export const protectSubscriber = async (req, res, next) => {
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      const token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (decoded.role !== "subscriber") {
        return res.status(403).json({ message: "Access denied" });
      }

      req.subscriber = await Subscriber.findById(decoded.id).select(
        "-password"
      );
      next();
    } catch {
      res.status(401).json({ message: "Invalid token" });
    }
  } else {
    res.status(401).json({ message: "No token provided" });
  }
};
