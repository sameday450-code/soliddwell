import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SolidDwell - Find Your Perfect Rental",
    template: "%s | SolidDwell",
  },
  description:
    "Discover, search, and rent properties with SolidDwell. Modern real estate rental platform with map-based search, real-time messaging, and seamless booking.",
  keywords: [
    "real estate",
    "rental",
    "property",
    "apartment",
    "house",
    "lease",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#18181B",
                border: "1px solid #27272A",
                color: "#FFFFFF",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
