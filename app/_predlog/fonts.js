import { Geist } from "next/font/google";

/* The face of the sites in the preview. Not preloaded, so it never delays the
   page itself. (next/font needs the subsets written out in the call.) */
const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--p-geist",
  preload: false,
});

export const previewFonts = geist.variable;
