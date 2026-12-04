import User from "../models/user.js";
import { NextFunction, Request, Response } from "express";
import "express-session";

declare module "express-session" {
  interface SessionData {
    returnTo?: string;
  }
};

// export const renderSignup = (req: Request, res: Response) => {
//   res.render('users/signup');
// };

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, username, password } = req.body;
    const user = new User({ email, username });
    const regUser = await User.register(user, password);
    req.login(regUser as any, err => {
      if (err) return next(err);

      return res.status(201).json({
        message: "Welcome to PeakyBlogger",
        redirect: '/walks'
      });
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred"});
  }
};

// export const renderLogin = (req: Request, res: Response) => {
//   res.render('users/login');
// };

export const login = (req: Request, res: Response) => {
  const { username } = req.body;

  const redirectUrl = req.session.returnTo || '/homehub';
  delete req.session.returnTo;

  res.json({ 
    message: `Welcome back ${username}!!!`,
    redirectUrl
  }); 
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
  req.logout((err) => {
    if (err) return next(err);

    return res.status(200).json({
      message: 'Successfully logged out',
      redirect: '/homehub'
    });
  });
};