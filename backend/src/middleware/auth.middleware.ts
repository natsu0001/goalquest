
import { Request, Response, NextFunction } from "express";
import {
  supabaseAdmin,
  createUserClient,
} from "../config/supabase";

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Authentication required",
      });
      return;
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Access token missing",
      });
      return;
    }

    const { data, error } =
      await supabaseAdmin.auth.getUser(token);

    if (error || !data.user) {
      res.status(401).json({
        success: false,
        message: "Invalid or expired access token",
      });
      return;
    }

    req.userId = data.user.id;
    req.supabase = createUserClient(token);

    next();
  } catch (error) {
    next(error);
  }
}
