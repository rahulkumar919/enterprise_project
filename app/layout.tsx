import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";

export const metadata: Metadata = {
  title: "SkillForge Enterprise | Upskill Your Entire Team at Scale",
  description:
    "SkillForge Enterprise helps L&D leaders build high-performance teams through curated programs, live mentorship, and real-time learning analytics. Request a demo today.",
  keywords: [
    "enterprise learning",
    "corporate training",
    "upskilling",
    "L&D platform",
    "team learning",
    "employee development",
  ],
  openGraph: {
    title: "SkillForge Enterprise | Upskill Your Entire Team at Scale",
    description:
      "Curated programs, live mentorship, and real-time analytics for enterprise learning at scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
