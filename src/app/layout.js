import "./globals.css";
import { HOTEL_CONFIG } from "@/lib/config";

const metadataBaseUrl = HOTEL_CONFIG.defaultPublicUrl
  ? HOTEL_CONFIG.defaultPublicUrl
  : "https://reservation.theskyyard.com";

export const metadata = {
  metadataBase: new URL(metadataBaseUrl),
  title: `${HOTEL_CONFIG.name} — Table Reservation`,
  description: `Scan & reserve your table at ${HOTEL_CONFIG.name} (${HOTEL_CONFIG.tagline}). Instant WhatsApp booking.`,
  openGraph: {
    title: `${HOTEL_CONFIG.name} — Table Reservation`,
    description: `Reserve your preferred date, time slot, and cuisine at ${HOTEL_CONFIG.name}.`,
    type: "website",
    images: [
      {
        url: HOTEL_CONFIG.logoPath,
        width: 1200,
        height: 1200,
        alt: `${HOTEL_CONFIG.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HOTEL_CONFIG.name} — Guest Registration`,
    description: `Reserve your preferred date and time slot at ${HOTEL_CONFIG.name}.`,
    images: [HOTEL_CONFIG.logoPath],
  },
  icons: {
    icon: "/skylogo.jpeg",
    shortcut: "/skylogo.jpeg",
    apple: "/skylogo.jpeg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/skylogo.jpeg" type="image/jpeg" />
        <link rel="shortcut icon" href="/skylogo.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/skylogo.jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans-clean antialiased bg-white text-[#14120e] selection:bg-[#d4af37]/25 selection:text-[#14120e]">
        {children}
      </body>
    </html>
  );
}
