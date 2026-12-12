import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

// General Sans (Fontshare, ITF Free Font License — see app/fonts/LICENSE.txt), used for headings.
const display = localFont({
  src: [
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "Dennys Cedeño — DevOps · Cloud & Security Engineer",
  description:
    "Dennys Cedeño, DevOps · Cloud & Security Engineer (DevSecOps). AWS & Azure, AI automation. Available for contract work.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${display.variable}`}>
      <body className="bg-sb-black font-sans text-white antialiased">{children}</body>
    </html>
  );
}
