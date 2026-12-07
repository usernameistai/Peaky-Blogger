
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { access } from "node:fs/promises";

const publicDir = fileURLToPath(
  new URL("../public/", import.meta.url)
);

const source = path.join(publicDir, "favicon.svg");

const icons = [
  { name: "pwa-192.png", size: 192 },
  { name: "pwa-512.png", size: 512 },
  { name: "apple-touch-icon.png", size: 180 },
];

const generateIcons = async () => {
  try {
    await access(source);

    for (const { name, size } of icons) {
      await sharp(source)
        .resize(size, size, {
          fit: "contain",
          position: "centre",
        })
        .png({ compressionLevel: 9 })
        .toFile(path.join(publicDir, name));

      console.log(`✅ Generated ${name} (${size}x${size})`);
    }

    console.log("🌳🍴 All Peaky Blogger icons generated!");
  } catch (error) {
    console.error("❌ Icon generation failed:", error);
    process.exitCode = 1;
  }
};

await generateIcons();
