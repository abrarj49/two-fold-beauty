import { Cormorant_Garamond, Jost, Mrs_Saint_Delafield } from "next/font/google";

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const jost = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const mrsSaint = Mrs_Saint_Delafield({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["400"],
  display: "swap",
});
