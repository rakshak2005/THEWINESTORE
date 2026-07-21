import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Homemade Wines | Premium Non-Alcoholic Fruit Wines from Madikeri, Coorg",
  description: "Experience nature in every bottle with premium, handcrafted, non-alcoholic fruit wines from Madikeri, Coorg. Made from authentic traditional recipes and 100% natural ingredients.",
  keywords: [
    "non-alcoholic wine",
    "fruit wine",
    "homemade wine",
    "coorg wine",
    "madikeri wine",
    "handcrafted wine",
    "natural fruit wine",
    "grape wine",
    "pineapple wine",
    "nellikai wine",
    "villedelle wine",
    "coorg tourism gifts"
  ],
  authors: [{ name: "Homemade Wines Madikeri" }],
  openGraph: {
    title: "Homemade Wines | Premium Non-Alcoholic Fruit Wines | Madikeri, Coorg",
    description: "Handcrafted, non-alcoholic fruit wines inspired by the misty hills of Madikeri. Made with traditional recipes and 100% natural local fruits.",
    url: "https://homemadewines.coorg",
    siteName: "Homemade Wines Coorg",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Homemade Wines Coorg",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Homemade Wines | Premium Non-Alcoholic Fruit Wines",
    description: "Experience nature in every bottle with premium, handcrafted, non-alcoholic fruit wines from Madikeri, Coorg.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured SEO Schema markup for the brand
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Winery",
    "name": "Homemade Wines",
    "description": "Premium handcrafted non-alcoholic fruit wines from Madikeri, Coorg. Traditional recipe, 100% natural, healthy choice.",
    "image": "https://homemadewines.coorg/og-image.jpg",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "JP Nagar, Bangalore",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    },
    "priceRange": "$$",
    "telephone": "+919606182229",
    "url": "https://homemadewines.coorg"
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="bg-bg-dark text-brand-cream font-sans min-h-full flex flex-col antialiased selection:bg-brand-gold selection:text-bg-dark">
        {/* Fine-grain noise texture for luxury paper/metallic appearance */}
        <div className="noise-overlay" />
        
        <main className="flex-grow flex flex-col relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
