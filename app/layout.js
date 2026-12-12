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

const TITLE = "Dennys Cedeño — DevOps · Cloud & Security Engineer";
const DESCRIPTION =
  "I build infrastructure nobody breaks into and nothing takes down. DevSecOps on AWS & Azure, AI automation. Available for contract work.";

export const metadata = {
  metadataBase: new URL("https://dennys.thesingularitybox.com"),
  title: TITLE,
  description: DESCRIPTION,
  // Link previews (LinkedIn, Slack, X): public/og.png, 1200x630.
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Dennys Cedeño",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Dennys Cedeño — I build infrastructure nobody breaks into and nothing takes down." }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.png"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${display.variable}`}>
      <body className="bg-sb-black font-sans text-white antialiased">{children}</body>
    </html>
  );
}
