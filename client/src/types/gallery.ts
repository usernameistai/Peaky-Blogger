export interface GalleryImage {
  id: string;
  src: string;
  fullSrc: string;
  alt: string;
  caption: string;
  source: "public" | "cloudinary";
};