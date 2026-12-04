import express from "express";
import Walk from "../models/walk.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import fs from "fs";

const router = express.Router({ mergeParams: true });
dotenv.config();


router.get('/homehub', async (req, res) => {
  const walks = await Walk.find({})
    .select('title location description images geometry');
  res.render('homes/homehub', { walks });
});

router.get('/about', (req, res) => {
  res.render('homes/about');
});

router.get('/contact', (req, res) => {
  res.render('homes/contact');
});

router.get('/contactform', (req, res) => {
  res.render('homes/contactform');
});

router.get('/walks-map', async (req, res) => {
  const walks = await Walk.find({})
    .select('title location description images geometry');
  res.render('homes/walksmap', { walks });
});

router.get('/gallery', async (req, res) => {
  const walks = await Walk.find({});

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);

  const imagesDir = path.join(__dirname, '../public/images');

  let publicImages: string[] = [];

  try {
    const files = fs.readdirSync(imagesDir);
    publicImages = files.filter(file => 
      ['.webp', '.jpg', '.jpeg', '.png'].includes(path.extname(file).toLowerCase())
    );
  } catch (err) {
    console.error("Error reading public images directory", err);
  }

  res.render('homes/gallery', { walks, publicImages });
});

export default router;