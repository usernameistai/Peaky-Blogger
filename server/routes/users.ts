import express from "express";
import { login, logout, signup } from "../controllers/users.controller.js";
// import { renderLogin, renderSignup } from "../controllers/users.controller.js";
import catchAsync from "../utils/catchAsync.js";
import passport from "passport";
import multer from "multer";
import { storage } from "../cloudinary/index.js";
const upload = multer({ storage });

const router = express.Router({ mergeParams: true });

router.route('/signup').post(upload.none(), catchAsync(signup));

router.route('/login').post(passport
  .authenticate(
    'local', 
    { failureMessage: true, keepSessionInfo: true }
  ),
  login
);

router.get('/current-user', (req, res) => {
  if (!req.isAuthenticated() || !req.user) {
    return res.status(401).json({ user: null });
  };

  return res.json({
    user: {
      _id: req.user._id.toString(),
      username: req.user.username
    }
  });
});

// router.get('/logout', catchAsync(logout));
router.post('/logout', catchAsync(logout));

export default router;