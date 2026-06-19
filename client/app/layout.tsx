import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navigation } from "@/components/layout/Navigation";
import { IntroLoader } from "@/components/motion/IntroLoader";
import { LOGO_PATH } from "@/lib/brand";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FCD Studio | Designing Brands That People Remember",
    template: "%s",
  },
  description:
    "Luxury brand design studio for logo design, brand identity, poster design, social media creatives, and campaign systems.",
  icons: {
    icon: [{ url: LOGO_PATH, sizes: "1024x1024", type: "image/png" }],
    shortcut: LOGO_PATH,
    apple: [{ url: LOGO_PATH, sizes: "1024x1024", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <IntroLoader />
        <Navigation />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
