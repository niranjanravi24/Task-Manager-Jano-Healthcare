// POST /signup
// POST /login
import express from "express";
import { signup, login } from "../controllers/authController";
import passport from "../config/passport";

const router = express.Router();

// Redirect to Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req: any, res) => {
    res.json({
      message: "Google login successful",
      token: req.user.token,
      user: req.user.user,
    });
  }
);

router.post("/signup", signup);
router.post("/login", login);

export default router;