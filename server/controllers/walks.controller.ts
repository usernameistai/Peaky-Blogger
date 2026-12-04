import Walk from "../models/walk.js";
import mbxGeocoding from "@mapbox/mapbox-sdk/services/geocoding.js";
const mapBoxToken = process.env.VITE_MAPBOX_TOKEN;
const geocoder = mbxGeocoding({ accessToken: mapBoxToken });
import { cloudinary } from "../cloudinary/index.js";
import type { Request, Response } from "express";

type CloudinaryMulterFile = Express.Multer.File & {
  public_id: string;
  secure_url: string;
  bytes: number;
}

export const renderHomehub = async (req: Request, res: Response) => {
  const walks = await Walk.find({})
    .select('title location description images geometry');
  // res.render('homes/homehub', { walks });
  return res.status(200).json({
    message: "Homehub",
    walks
  });
};

export const index = async (req: Request, res: Response) => {
  const walks = await Walk.find({})
    .select('title location description images geometry');
  // res.render('walks/index', { walks });
  res.status(200).json({
    message: "Walks",
    walks
  });
};

export const renderNewForm = (req: Request, res: Response) => {
  res.render('walks/new');
};

export const createWalk = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    };

    const geoData = await geocoder.forwardGeocode({
      query: req.body.walk.location,
      limit: 1
    }).send();
    const walk = new Walk(req.body.walk);
    const files = (req.files ?? []) as CloudinaryMulterFile[];

    walk.geometry = geoData.body.features[0].geometry;

    walk.images = files.map(f => ({
      url: f.secure_url,
      filename: f.public_id
    }));
    walk.author = req.user._id;
    await walk.save();

    return res.status(201).json({
      message: 'Walk created successfully',
      redirect: `/walks/${walk._id}`
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};

export const showWalk = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const walk = await Walk.findById(id)
      .populate({ path: 'reviews', populate: { path: 'author' }})
      .populate('author');
    if (!walk) {
      return res.status(404).json({
        message: 'Canot find that walk',
        redirect: '/walks'
      });
    };
    // return res.status(200).render('walks/show', {walk: walk});
    return res.status(200).json({
      message: "This is a walk",
      walk
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};

export const renderEditForm = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const walk = await Walk.findById(id);
    if (!walk) {
      return res.status(404).json({
        message: 'Cannot find that walk',
        redirect: '/walks'
      });
    }
    // return res.status(200).render('walks/edit', {walk: walk});
    return res.status(200).json({
      message: 'Let us get editing',
      walk
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};

export const updateWalk = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const walk = await Walk.findByIdAndUpdate(
      id, 
      { ...req.body.walk },
      { new: true, runValidators: true }
    );

    if (!walk) {
      return res.status(404).json({
        message: 'Cannot find that walk',
        redirect: '/walks'
      })
    };

    const files = (req.files ?? []) as CloudinaryMulterFile[];

    const imgs = files.map(f => ({
      url: f.secure_url,
      filename: f.public_id
    }));
    walk?.images.push(...imgs);
    await walk?.save();
    
    if (req.body.deleteImages) {
      for (let filename of req.body.deleteImages) {
        await cloudinary.uploader.destroy(filename);
      }
    };
    return res.status(201).json({
      message: 'Successfully update Walk',
      redirect: `/walks/${walk?._id}`
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};

export const deleteWalk = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const walk = await Walk.findById(id);

    if (!walk) {
      return res.status(404).json({
        message: 'Cannot find that walk',
        redirect: '/walks'
      });
    }
    // Delete associated Cloudinary Images
    const images = walk.images.filter(image => image.filename);
    const results = await Promise.all(
      images.map(image => cloudinary.uploader.destroy(image.filename, {
        invalidate: true
      }))
    );
    // Check Cloudinary deletion results
    const failed = results.filter(
      result => result.result !== "ok" && result.result !== "not found"
    );
    if (failed.length) {
      return res.status(502).json({
        message: "Unable to delete all walk images"
      });
    }
    // DeleteMongoDB doc
    await walk.deleteOne();

    return res.status(200).json({
      message: 'Successfully deleted your walk',
      redirect: '/walks'
    })
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};

export const searchWalk = async (req: Request, res: Response) => {
  try {
    const searchQuery = req.query.q;
    if (typeof searchQuery !== "string") {
      return res.status(400).json({ message: 'Invalid serach query' })
    };

    const walks = await Walk.find({
      title: { $regex: searchQuery, $options: "i" }
    });
    return res.status(200).render('walks/index', { 
      walks, 
      query: searchQuery 
    });
  } catch (err) {
    if (err instanceof Error) {
      console.error("Detailed backend error", err.message);
      return res.status(500).json({ message: err.message });
    }
    console.error("Unknown backend error", err);
    return res.status(500).json({ message: "An unexpected error occurred" });
  }
};