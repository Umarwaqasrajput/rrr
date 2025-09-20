import "./globals.css";
import React from "react";

export const metadata = {
  title: "Aurora Project",
  description: "Unique Northern Lights Theme Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>✨ Aurora Project 🌌</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/gallery">Gallery</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Aurora Project | Glow with Nature 🌠</footer>
      </body>
    </html>
  );
}
