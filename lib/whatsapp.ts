import { companyData } from "@/data/company";

export function whatsappUrl(message: string): string {
  // wa.me takes the full international number as digits only.
  return `https://wa.me/${companyData.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
