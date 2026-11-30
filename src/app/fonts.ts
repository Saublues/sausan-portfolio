import localFont from "next/font/local";

export const uncutSans = localFont({
  src: [
    { path: "./fonts/uncut-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/uncut-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/uncut-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/uncut-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-uncut-sans",
  display: "swap",
  preload: true,
});

export const geistPixelSquare = localFont({
  src: [
    { path: "./fonts/GeistPixel-Square.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-geist-pixel-square",
  display: "swap",
  preload: true,
});
