import express from "express";
import catchAsync from "../utils/catchAsync.js";
import { createWalk, deleteWalk, index, renderEditForm, renderNewForm, searchWalk, showWalk, updateWalk } from "../controllers/walks.controller.js";
import { isAuthor, isLoggedIn, validateWalk } from "../middleware.js";
import multer from "multer";
import { storage } from "../cloudinary/index.js";
const upload = multer({ storage });

const router = express.Router({ mergeParams: true });

router.route('/')
    .get(catchAsync(index))
    .post(isLoggedIn, upload.array('image'), validateWalk, catchAsync(createWalk));

// router.get('/new', isLoggedIn, renderNewForm);

router.get('/search', searchWalk);

router.route('/:id')
    .get(catchAsync(showWalk))
    .put(isLoggedIn, isAuthor, upload.array('image'), validateWalk, catchAsync(updateWalk))
    .delete(isLoggedIn, isAuthor, catchAsync(deleteWalk));

router.get('/:id/edit', isLoggedIn, isAuthor, catchAsync(renderEditForm));

export default router;