import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Pixel — Your Intelligent AI Assistant",
  description:
    "Pixel is a next-generation AI assistant created by Neelaksh Naithani. Fast, elegant, and built for real work.",
  metadataBase: new URL("https://pixel-ai.example.com"),
  openGraph: {
    title: "Pixel — Your Intelligent AI Assistant",
    description: "The next generation AI assistant, created by Neelaksh Naithani.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body bg-space-950 text-[#E8E9F3] antialiased">
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(13,18,32,0.9)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#E8E9F3",
              backdropFilter: "blur(20px)",
            },
          }}
        />
      </body>
    </html>
  );
}
