import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blog Content Gap Finder – Find Topics Competitors Haven't Covered",
  description: "Analyze competitor blogs and identify content gaps your audience is searching for. Actionable SEO opportunities for content marketers and bloggers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f30f68ef-5c71-4421-a048-fe9709b3e7da"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
