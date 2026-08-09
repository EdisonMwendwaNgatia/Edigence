import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatKenyanPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.startsWith("0")) {
    return "+254" + cleaned.slice(1);
  }
  if (cleaned.startsWith("254")) {
    return "+" + cleaned;
  }
  if (!cleaned.startsWith("+") && cleaned.length >= 9) {
    return "+254" + cleaned;
  }
  return phone;
}
