// src/config.js
export const API_BASE_URL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000"
    : "https://sababa-tours-backend.onrender.com";

// Official contact details: used on the website, the footer, the Meet Us page, bills and invoices
export const DESK_EMAIL = "sababatours@info.com";
export const DESK_PHONE = "01516195904";
export const DESK_WHATSAPP = "8801516195904"; // same number, international format for wa.me
export const DESK_ADDRESS = "Chittagong, Bangladesh";

// Shown on the booking form before a customer sends a request. Edit this text to match your real refund policy.
export const REFUND_NOTE =
  "If you cancel in time, our travel desk will contact you about any amount you have already paid.";
