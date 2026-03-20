// Main Express app setup

// Middleware (JSON, CORS)

// Routes setup
import express from "express";
import taskRoutes from "./routes/taskRoutes";
import authRoutes from "./routes/authRoutes";
import session from "express-session";
import passport from "./config/passport";

const app = express();

app.use(express.json());

// Mount routes
app.use("/tasks", taskRoutes);
app.use("/auth",authRoutes);
app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
  })
);


app.use(passport.initialize());
app.use(passport.session());
export default app;