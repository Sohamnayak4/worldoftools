import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";

// Loaded once and shared by every language's root layout.
export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});
