import express from "express";
import {
  registerSubscriber,
  loginSubscriber,
} from "../controllers/subscriberAuthController.js";

const router = express.Router();

router.post("/register", registerSubscriber);
router.post("/login", loginSubscriber);

export default router;
