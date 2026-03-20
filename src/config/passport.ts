import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import jwt from "jsonwebtoken";
import { pool } from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "JANOTASKASSIGNMENT";
console.log(`client id: ${process.env.GOOGLE_CLIENT_ID}`);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: "/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0].value;

        // Check if user exists
        let result = await pool.query(
          "SELECT * FROM users WHERE email = $1",
          [email]
        );

        let user = result.rows[0];

        // If not exists → create user
        if (!user) {
          result = await pool.query(
            "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *",
            [email, "google_auth"]
          );
          user = result.rows[0];
        }

        // Generate JWT
        const token = jwt.sign({ userId: user.id }, JWT_SECRET);

        return done(null, { user, token });
      } catch (err) {
        return done(err, undefined);
      }
    }
  )
);

export default passport;