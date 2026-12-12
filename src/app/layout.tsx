import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { TransitionProvider } from "@/components/TransitionContext";
import { AudioProvider } from "@/components/AudioContext";

export const metadata: Metadata = {
  title: "Mohit Yadav — AI Developer & Future Founder of S&M Industries",
  description:
    "Portfolio of Mohit Yadav, B.Tech IT student, AI Developer, Full-Stack Engineer, and aspiring entrepreneur behind S&M Industries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <SmoothScroll>
          <AudioProvider>
            <TransitionProvider>
              <Preloader />
              {children}
            </TransitionProvider>
          </AudioProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
