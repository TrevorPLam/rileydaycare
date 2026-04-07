import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Riley Day Care",
    default: "Riley Day Care - Quality Childcare in Dallas, TX",
  },
  description: "Riley Day Care provides nurturing, educational childcare services in Dallas, Texas. Licensed daycare center offering safe, loving care for children. Schedule a tour today!",
  keywords: ["daycare", "childcare", "preschool", "Dallas", "Texas", "Riley Day Care", "early learning"],
  authors: [{ name: "Riley Day Care" }],
  creator: "Riley Day Care",
  publisher: "Riley Day Care",
  metadataBase: new URL("https://rileydaycare.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Riley Day Care - Quality Childcare in Dallas, TX",
    description: "Nurturing, educational childcare services in Dallas, Texas. Licensed daycare center providing safe, loving care for children.",
    url: "https://rileydaycare.com",
    siteName: "Riley Day Care",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Riley Day Care - Quality Childcare in Dallas, TX",
    description: "Nurturing, educational childcare services in Dallas, Texas.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ChildCare",
  "@id": "https://rileydaycare.com",
  "name": "Riley Day Care",
  "image": "https://rileydaycare.com/og-image.jpg",
  "url": "https://rileydaycare.com",
  "telephone": "+1-972-286-0357",
  "email": "info@rileydaycare.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1509 Haymarket Rd",
    "addressLocality": "Dallas",
    "addressRegion": "TX",
    "postalCode": "75253",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.6823,
    "longitude": -96.7969
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "06:30",
      "closes": "18:30"
    }
  ],
  "areaServed": {
    "@type": "City",
    "name": "Dallas"
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://rileydaycare.com/#organization",
  "name": "Riley Day Care",
  "url": "https://rileydaycare.com",
  "logo": "https://rileydaycare.com/logo.png",
  "sameAs": [
    "https://facebook.com/rileydaycare",
    "https://instagram.com/rileydaycare"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} font-sans antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([localBusinessSchema, organizationSchema]),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
