import RegistrationForm from "@/components/RegistrationForm";
import { HOTEL_CONFIG } from "@/lib/config";

export const metadata = {
  title: `${HOTEL_CONFIG.name} — Table Reservation`,
  description: `Reserve your table at ${HOTEL_CONFIG.name} (${HOTEL_CONFIG.tagline}). Open daily ${HOTEL_CONFIG.hours}.`,
};

export default function HomePage() {
  return <RegistrationForm />;
}
