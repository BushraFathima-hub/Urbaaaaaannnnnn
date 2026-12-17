import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BookingProvider } from "@/context/booking-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { GlobalOverlays } from "@/components/global-overlays";
import { FloatingCartBar } from "@/components/floating-cart-bar";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#faf8f4",
  interactiveWidget: "resizes-content",
};

export const metadata: Metadata = {
  title: "Urban Company — Precision Home Services & Smart Hardware",
  description:
    "Ultra-clean home services platform with fixed rate cards, live technician dispatch, and 30-day warranty across India.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon-app.svg",
    apple: "/icon-app.svg",
  },
  appleWebApp: {
    capable: true,
    title: "Urban Company",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-[100dvh] flex flex-col bg-white text-zinc-950 antialiased">
        <BookingProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <GlobalOverlays />
          <FloatingCartBar />
        </BookingProvider>
      </body>
    </html>
  );
}
