import {
  Archivo,
  DM_Serif_Display,
  Fraunces,
  Outfit,
  Space_Grotesk,
} from "next/font/google";

/* The preview sites have their own type. None of it is preloaded: a face is
   fetched only when a site that uses it is on screen. (next/font needs the
   subsets written out in every call.) */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--p-archivo",
  preload: false,
});
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--p-fraunces",
  preload: false,
});
const dm = DM_Serif_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--p-dm",
  preload: false,
});
const space = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--p-space",
  preload: false,
});
const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--p-outfit",
  preload: false,
});

export const previewFonts = [archivo, fraunces, dm, space, outfit]
  .map((f) => f.variable)
  .join(" ");
