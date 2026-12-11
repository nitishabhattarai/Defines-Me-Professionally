import type { Metadata, Viewport } from "next";
import { Inter, Lora, Plus_Jakarta_Sans } from "next/font/google";
import { profile, seo, services, siteUrl, skills } from "@/lib/content";
import "./globals.css";

const body = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const display = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const serif = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: seo.title,
    description: seo.description,
    locale: "en_US",
    firstName: "Nitisha",
    lastName: "Bhattarai",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
   verification: {
    google: 'pHr2j9xDeQ0OZdT92Z1uDX5nWzTRg4MK7MUEzQxDCXQ',
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f7f3",
};

const address = {
  "@type": "PostalAddress",
  addressLocality: "Kathmandu",
  addressCountry: "NP",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: siteUrl,
      name: seo.title,
      mainEntity: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.title,
      description: seo.description,
      url: siteUrl,
      email: `mailto:${profile.email}`,
      address,
      sameAs: [profile.linkedin],
      knowsAbout: skills,
      knowsLanguage: ["en", "ne"],
      worksFor: { "@type": "Organization", name: "Vidhypro Crafts Pvt. Ltd." },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Itahari International College",
      },
      makesOffer: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `Freelance: ${service.title}`,
          description: service.text,
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${body.variable} ${display.variable} ${serif.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
