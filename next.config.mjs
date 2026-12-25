import fs from "node:fs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The names of the files in public/photos/, read once when the site is built. A poster whose
  // photo is not there falls back to its drawing.
  env: { PHOTOS: JSON.stringify(fs.readdirSync(new URL("./public/photos/", import.meta.url)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))) },
};
export default nextConfig;
