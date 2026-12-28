export const HOTEL_CONFIG = {
  name: "The Sky Yard",
  tagline: "Fine Dine | Bar | Lounge | Cafe",
  hours: "11:00 AM - 11:30 PM",
  whatsappNumber: "916284359871",
  displayPhone: "+91 6284 359 871",
  logoPath: "/logo4.png",
  defaultPublicUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
};

export const CUISINE_OPTIONS = [
  { id: "Veg", label: "Veg", indicator: "veg" },
  { id: "Non-Veg", label: "Non-Veg", indicator: "non-veg" },
];

export const OFFER_OPTIONS = [
  {
    id: "table-2",
    title: "Table for 2",
    details: "Pay ₹1,499 | Enjoy ₹1,800 credit",
    fullText: "Table for 2 — Pay ₹1,499 | Enjoy ₹1,800 credit",
    guests: 2,
  },
  {
    id: "table-4",
    title: "Table for 4",
    details: "Pay ₹2,999 | Enjoy ₹3,600 credit",
    fullText: "Table for 4 — Pay ₹2,999 | Enjoy ₹3,600 credit",
    guests: 4,
  },
  {
    id: "table-6",
    title: "Table for 6",
    details: "Pay ₹4,499 | Enjoy ₹5,400 credit",
    fullText: "Table for 6 — Pay ₹4,499 | Enjoy ₹5,400 credit",
    guests: 6,
  },
];

export const TIME_SLOTS = [
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
  "09:00 PM",
  "09:30 PM",
  "10:00 PM",
  "10:30 PM",
  "11:00 PM",
  "11:30 PM",
];

export function formatReadableDate(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function isLocalHostUrl(urlString) {
  try {
    const parsed = new URL(urlString);
    return (
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "::1" ||
      parsed.hostname.endsWith(".local")
    );
  } catch {
    return true;
  }
}

export function isPrivateIpUrl(urlString) {
  try {
    const parsed = new URL(urlString);
    const h = parsed.hostname;
    return (
      isLocalHostUrl(urlString) ||
      h.startsWith("192.168.") ||
      h.startsWith("10.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(h)
    );
  } catch {
    return true;
  }
}

export function buildWhatsAppMessage({ name, date, timeslot, cuisine, origin }) {
  const formattedDate = formatReadableDate(date);
  const lines = [
    `*${HOTEL_CONFIG.name.toUpperCase()} - TABLE RESERVATION*`,
    `_${HOTEL_CONFIG.tagline}_`,
    "",
    "Hello! I would like to request a table reservation:",
    "",
    `*Name:* ${name.trim()}`,
    `*Date:* ${formattedDate}`,
    `*Table Reservation:* ${timeslot}`,
    `*Cuisine:* ${cuisine}`,
    `*Opening Hours:* ${HOTEL_CONFIG.hours}`,
  ];

  // Include the hosted logo link when running on a public domain
  // so WhatsApp can display the hotel logo preview card.
  if (origin && !isPrivateIpUrl(origin)) {
    const cleanOrigin = origin.replace(/\/+$/, "");
    lines.push("", `*Logo:* ${cleanOrigin}${HOTEL_CONFIG.logoPath}`);
  }

  lines.push("", "Please confirm my table reservation. Thank you!");
  return lines.join("\n");
}

export function buildWhatsAppUrl({ name, date, timeslot, cuisine, origin }) {
  const message = buildWhatsAppMessage({ name, date, timeslot, cuisine, origin });
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${HOTEL_CONFIG.whatsappNumber}?text=${encodedText}`;
}
