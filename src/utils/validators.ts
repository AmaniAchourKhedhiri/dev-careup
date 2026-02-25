import * as yup from "yup";

export function isValidTunisianPhone(phone: string): boolean {
  return /^[2459]\d{7}$/.test(phone);
}

export function isStrongPassword(password: string): boolean {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

export function isValidDate(dateStr: string): boolean {
  const d = new Date(dateStr);
  return !isNaN(d.getTime());
}

export function isPastDate(dateStr: string): boolean {
  return new Date(dateStr) < new Date();
}