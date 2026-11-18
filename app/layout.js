import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Dennys Cedeño — DevOps, Network & AI Engineer",
  description:
    "Dennys Cedeño — DevOps, Network & AI Engineer. Networking, cloud, security, software and AI agents. Founder of Singularity Box. Certified in Cisco, Fortinet, AWS and Azure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={mono.variable}>
      <body className="bg-term-bg font-mono text-zinc-300 antialiased">
        {children}
      </body>
    </html>
  );
}
