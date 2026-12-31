import localFont from "next/font/local";

/** Tipografías servidas desde el propio sitio (licencia libre OFL): Unbounded, Inter y Space Mono. */
export const displayFont = localFont({
  src: "./tipografias/unbounded-latin-wght-normal.woff2",
  weight: "200 900",
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = localFont({
  src: "./tipografias/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

export const monoFont = localFont({
  src: [
    { path: "./tipografias/space-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./tipografias/space-mono-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-mono",
  display: "swap",
});
