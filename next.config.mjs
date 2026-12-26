import fs from "node:fs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The names of the files in public/photos/, read once when the site is built, so a detail
  // page only shows a photo that is really there.
  env: { PHOTOS: JSON.stringify(fs.readdirSync(new URL("./public/photos/", import.meta.url)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))) },
};
export default nextConfig;
