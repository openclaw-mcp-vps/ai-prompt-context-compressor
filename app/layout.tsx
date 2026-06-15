import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Context Compressor – Compress Prompts Without Losing Meaning",
  description: "Automatically compress long prompts and context windows while preserving essential information. Built for AI app developers and agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="168d63ad-4380-4de5-b465-17b24f1ed924"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
