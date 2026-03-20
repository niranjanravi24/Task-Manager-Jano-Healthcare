// Checks JWT token

// Verifies user is logged in

// Protects routes
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "JANOTASKASSIGNMENT";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number };

    // attach user info to request
    (req as any).user = decoded;

    next(); // move to next function
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};