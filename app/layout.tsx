import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumi Dental Studio | A little more you, every day",
  description: "Thoughtful dental care, a gentle touch, and a team that makes every visit feel easy. Come find your brighter smile at Lumi Dental Studio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
