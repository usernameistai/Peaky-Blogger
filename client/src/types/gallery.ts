export interface GalleryImage {
  id: string;
  src: string;
  fullSrc: string;
  alt: string;
  source: "public" | "cloudinary";
};