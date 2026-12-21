"use client";

import { useState, useEffect } from "react";
import {
  User,
  Phone,
  CalendarDays,
  Clock,
  UtensilsCrossed,
  Send,
  CheckCircle,
  Check,
  Users,
  Minus,
  Plus,
  ChevronDown,
} from "lucide-react";
import {
  HOTEL_CONFIG,
  CUISINE_OPTIONS,
  TIME_SLOTS,
  formatReadableDate,
} from "@/lib/config";

const WHATSAPP_NUMBER = "916284359871";

function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function RegistrationForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [today, setToday] = useState("");
  const [timeslot, setTimeslot] = useState("");
  const [cuisine, setCuisine] = useState("Veg");
  const [guests, setGuests] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const todayValue = getTodayIsoDate();
    setToday(todayValue);
    setDate(todayValue);
    console.log("[TableReservation] Form ready", {
      whatsappNumber: WHATSAPP_NUMBER,
      today: todayValue,
      defaultCuisine: "Veg",
      defaultGuests: 1,
    });
  }, []);

  const handleSelectCuisine = (selected) => {
    console.log("[TableReservation] Selected cuisine:", selected);
    setCuisine(selected);
  };

  const handleSelectTimeSlot = (slot) => {
    console.log("[TableReservation] Selected time slot:", slot);
    setTimeslot(slot);
  };

  const handleGuestsChange = (nextGuests) => {
    const clamped = Math.max(1, Math.min(50, nextGuests));
    console.log("[TableReservation] Selected guests:", clamped);
    setGuests(clamped);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();

    console.log("[TableReservation] Submit clicked:", {
      name,
      phone,
      date,
      guests,
      timeslot,
      cuisine,
    });

    if (!name.trim() || !phone.trim() || !date || !timeslot || !cuisine || guests < 1) {
      console.log("[TableReservation] Missing required field");
      return;
    }

    const lines = [
      "THE SKY YARD - TABLE RESERVATION",
      "",
      `Name: ${name.trim()}`,
      `Contact Number: ${phone.trim()}`,
      `Number of Persons: ${guests}`,
      `Date: ${formatReadableDate(date)}`,
      `Table Reservation: ${timeslot}`,
      `Cuisine: ${cuisine}`,
      `Opening Hours: ${HOTEL_CONFIG.hours}`,
      "",
      "Please confirm my table reservation.",
    ];

    const msg = lines.map((line) => encodeURIComponent(line)).join("%0A");
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

    console.log("[TableReservation] Opening WhatsApp URL:", whatsappUrl);

    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const isFormValid = Boolean(
    name.trim() && phone.trim() && date && timeslot && cuisine && guests >= 1
  );

  return (
    <main className="relative min-h-[100svh] w-full bg-white px-4 py-6 sm:px-6 sm:py-10 md:px-10 md:py-12 flex flex-col items-center justify-center">
      {/* Main Responsive Card (Mobile, iPad Mini, iPad Air, iPad Pro, Desktop) */}
      <section className="gold-card w-full max-w-[540px] md:max-w-[700px] lg:max-w-[1000px] rounded-[2rem] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Brand / Cardless Drinks (Top) + Logo (Center) + Cardless Food (Bottom) Panel */}
          <div className="lg:col-span-5 bg-white flex flex-col items-center justify-between gap-4 sm:gap-6 text-center relative">
            {/* Top Cardless Drinks Image */}
            <div className="w-full aspect-[16/9] overflow-hidden relative">
              <img
                src="/drinks-top.jpg"
                alt="Signature artisan drinks at The Sky Yard"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"
              />
            </div>

            {/* Center Logo + Title + Hours */}
            <div className="w-full px-5 sm:px-8 flex flex-col items-center">
              <div className="w-full max-w-[320px] sm:max-w-[350px] md:max-w-[370px] aspect-[2.7/1] mx-auto overflow-hidden flex items-center justify-center">
                <img
                  src={HOTEL_CONFIG.logoPath}
                  alt={`${HOTEL_CONFIG.name} - ${HOTEL_CONFIG.tagline}`}
                  className="w-[162%] max-w-none h-auto object-contain"
                />
              </div>

              <div className="mt-2 sm:mt-3">
                <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold tracking-wide bg-gradient-to-r from-[#7c3f20] via-[#a85a30] to-[#683218] bg-clip-text text-transparent leading-tight">
                  Table Reservation
                </h1>
              </div>

              <div className="mt-2 sm:mt-2.5 flex items-center justify-center gap-2 text-xs font-medium text-[#5c5340]">
                <Clock className="w-3.5 h-3.5 text-[#b5892e]" />
                <span>Open: {HOTEL_CONFIG.hours}</span>
              </div>
            </div>

            {/* Bottom Cardless Food Image */}
            <div className="w-full aspect-[16/9] overflow-hidden relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent z-10"
              />
              <img
                src="/food-bottom.jpg"
                alt="Fine dining cuisine at The Sky Yard"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Form Fields Panel */}
          <div className="relative lg:col-span-7 bg-white px-5 py-7 sm:px-8 sm:py-9 md:px-10 md:py-10 flex flex-col justify-center">
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#14120e]">
                  Reservation Details
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#5c5340]">
                  Enter your name, contact number, date, cuisine, and preferred time.
                </p>
              </div>

              {/* Name & Contact Number Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="guest-name"
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5340]"
                  >
                    <User className="w-4 h-4 text-[#b5892e]" />
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Sharma"
                    required
                    className="w-full rounded-full bg-[#fdfbf7] border border-[#d4af37]/45 px-5 py-3.5 text-base text-[#14120e] placeholder:text-[#9c917a] outline-none focus:border-[#b5892e] focus:ring-2 focus:ring-[#d4af37]/30 transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="guest-phone"
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5340]"
                  >
                    <Phone className="w-4 h-4 text-[#b5892e]" />
                    Contact Number
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    required
                    className="w-full rounded-full bg-[#fdfbf7] border border-[#d4af37]/45 px-5 py-3.5 text-base text-[#14120e] placeholder:text-[#9c917a] outline-none focus:border-[#b5892e] focus:ring-2 focus:ring-[#d4af37]/30 transition-all"
                  />
                </div>
              </div>

              {/* Date & Number of Persons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="visit-date"
                    className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5340]"
                  >
                    <CalendarDays className="w-4 h-4 text-[#b5892e]" />
                    Date
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    name="date"
                    min={today}
                    value={date}
                    onChange={(e) => {
                      console.log("[TableReservation] Selected date:", e.target.value);
                      setDate(e.target.value);
                    }}
                    required
                    className="light-date-input w-full rounded-full bg-[#fdfbf7] border border-[#d4af37]/45 px-5 py-3.5 text-base text-[#14120e] outline-none focus:border-[#b5892e] focus:ring-2 focus:ring-[#d4af37]/30 transition-all"
                  />
                </div>

                {/* Number of Persons */}
                <div className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5340]">
                    <Users className="w-4 h-4 text-[#b5892e]" />
                    Number of Persons
                  </span>
                  <div className="flex items-center justify-between gap-2 rounded-full bg-[#fdfbf7] border border-[#d4af37]/45 px-2.5 py-2">
                    <button
                      type="button"
                      onClick={() => handleGuestsChange(guests - 1)}
                      disabled={guests <= 1}
                      aria-label="Decrease number of persons"
                      className="w-9 h-9 rounded-full bg-white border border-[#d4af37]/40 flex items-center justify-center text-[#14120e] hover:border-[#b5892e] disabled:opacity-40 cursor-pointer active:scale-95 transition-all"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm sm:text-base font-bold text-[#14120e] px-2">
                      {guests} {guests === 1 ? "Person" : "Persons"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleGuestsChange(guests + 1)}
                      disabled={guests >= 50}
                      aria-label="Increase number of persons"
                      className="w-9 h-9 rounded-full bg-white border border-[#d4af37]/40 flex items-center justify-center text-[#14120e] hover:border-[#b5892e] disabled:opacity-40 cursor-pointer active:scale-95 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Cuisine (Veg / Non-Veg) */}
              <div className="flex flex-col gap-2.5">
                <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5340]">
                  <UtensilsCrossed className="w-4 h-4 text-[#b5892e]" />
                  Cuisine
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {CUISINE_OPTIONS.map((option) => {
                    const isSelected = cuisine === option.id;
                    const isVeg = option.indicator === "veg";
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectCuisine(option.id)}
                        style={
                          isSelected
                            ? {
                                backgroundColor: isVeg ? "#ecfdf5" : "#fef2f2",
                                borderColor: isVeg ? "#059669" : "#dc2626",
                                color: isVeg ? "#065f46" : "#991b1b",
                              }
                            : undefined
                        }
                        className={`flex items-center justify-center gap-2.5 rounded-full border px-4 py-3 text-sm font-semibold transition-all cursor-pointer active:scale-[0.98] ${
                          isSelected
                            ? isVeg
                              ? "bg-emerald-50 border-emerald-600 text-emerald-900"
                              : "bg-red-50 border-red-600 text-red-900"
                            : "bg-[#fdfbf7] border-[#d4af37]/40 text-[#3d3629] hover:border-[#b5892e]"
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-[4px] border-2 flex items-center justify-center shrink-0 ${
                            isVeg ? "border-emerald-600" : "border-red-600"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isVeg ? "bg-emerald-600" : "bg-red-600"
                            }`}
                          />
                        </span>
                        <span>{option.label}</span>
                        {isSelected && <Check className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 30-Minute Time Selection (Dropdown only) */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="visit-time"
                  className="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#5c5340]"
                >
                  <Clock className="w-4 h-4 text-[#b5892e]" />
                  <span>Select Time</span>
                </label>

                <div className="relative">
                  <Clock className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b5892e]" />
                  <select
                    id="visit-time"
                    name="timeslot"
                    value={timeslot}
                    onChange={(e) => handleSelectTimeSlot(e.target.value)}
                    required
                    className={`w-full appearance-none rounded-full bg-[#fdfbf7] border border-[#d4af37]/45 pl-12 pr-11 py-3.5 text-base font-medium outline-none focus:border-[#b5892e] focus:ring-2 focus:ring-[#d4af37]/30 transition-all cursor-pointer ${
                      timeslot ? "text-[#14120e]" : "text-[#9c917a]"
                    }`}
                  >
                    <option value="" disabled>
                      Select time
                    </option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot} className="text-[#14120e]">
                        {slot}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8f6818]" />
                </div>
              </div>

              {/* Live Selection Summary */}
              <div className="rounded-full border border-[#d4af37]/35 bg-[#fdfaf2] px-4 py-2.5 text-center text-xs text-[#5c5340]">
                Selected:{" "}
                <span className="font-semibold text-[#8f6818]">
                  {guests} {guests === 1 ? "Person" : "Persons"}
                </span>{" "}
                • <span className="font-semibold text-[#8f6818]">{cuisine}</span>
                {timeslot ? (
                  <>
                    {" "}
                    • <span className="font-semibold text-[#8f6818]">{timeslot}</span>
                  </>
                ) : null}
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!isFormValid}
                className="mt-1 gold-gradient-bg disabled:opacity-45 disabled:cursor-not-allowed w-full rounded-full px-6 py-4 text-sm sm:text-base font-bold text-black shadow-[0_12px_28px_-8px_rgba(212,175,55,0.45)] transition-all active:scale-[0.985] flex items-center justify-center gap-2.5 cursor-pointer"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Opened in WhatsApp!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Send via WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-6 text-center text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#7a6f59]">
        © {new Date().getFullYear()} {HOTEL_CONFIG.name} | {HOTEL_CONFIG.tagline}
      </footer>
    </main>
  );
}
