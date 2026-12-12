import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import { TransitionProvider } from "@/components/TransitionContext";
import { AudioProvider } from "@/components/AudioContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dennis",
});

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
    <html lang="en" className={plusJakarta.variable}>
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
