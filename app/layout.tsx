import type { Metadata } from "next";
import { JetBrains_Mono, Sora, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const pixel = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dimas Firmansyah — Web & Backend Developer",
    template: "%s — Dimas Firmansyah",
  },
  description:
    "Fullstack and backend developer with 5+ years of experience in scalable web applications, REST APIs, Golang, Node.js, and AI-powered solutions.",
  metadataBase: new URL("https://dimasfrmnsyah.github.io"),
  keywords: [
    "Web Developer",
    "Backend Developer",
    "Next.js Portfolio",
    "Node.js",
    "PHP",
    "Golang",
    "System Security",
  ],
  openGraph: {
    title: "Dimas Firmansyah — Web & Backend Developer",
    description:
      "Explore the work of Dimas Firmansyah: web applications, backend services, AI integration, and software engineering.",
    url: "https://dimasfrmnsyah.github.io",
    siteName: "Dimas Firmansyah",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${sora.variable} ${jetBrainsMono.variable} ${pixel.variable}`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
