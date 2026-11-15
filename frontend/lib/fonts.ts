import { Playfair_Display, Plus_Jakarta_Sans, Pinyon_Script } from "next/font/google";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const pinyon = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["400"],
  display: "swap",
});
