import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://digitechservices.in"),
  icons: { icon: { url: "/digitech-mark.svg", type: "image/svg+xml" } },
  title: {
    default: "DigiTech Services Limited | Website Design & Digital Marketing Agency",
    template: "%s | DigiTech Services Limited",
  },
  description:
    "DigiTech Services Limited creates high-converting websites, Google Ads campaigns, Meta Ads strategy, SEO growth systems and lead generation solutions for modern businesses.",
  keywords: [
    "website design company",
    "digital marketing agency",
    "SEO agency",
    "Google Ads agency",
    "Meta Ads agency",
    "lead generation services",
    "web development company",
    "Greater Noida digital agency",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "DigiTech Services Limited | Website Design & Digital Marketing Agency",
    description:
      "Build a stronger digital presence with website development, SEO, Google Ads, Meta Ads and lead generation services tailored for growing businesses.",
    url: "https://digitechservices.in",
    siteName: "DigiTech Services Limited",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/digitech-logo.jpg",
        width: 1200,
        height: 630,
        alt: "DigiTech Services Limited logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DigiTech Services Limited | Website Design & Digital Marketing Agency",
    description:
      "Websites, ads and SEO systems that help businesses attract more enquiries and grow online.",
    images: ["/digitech-logo.jpg"],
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#161121",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
