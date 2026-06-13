import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuRank – Local Restaurant Menu SEO",
  description: "Optimize your restaurant menu descriptions to rank higher in local Google searches and delivery apps. AI-powered keyword suggestions for restaurant owners."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d5aeda92-4864-4d72-a274-6498cf94cffb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
