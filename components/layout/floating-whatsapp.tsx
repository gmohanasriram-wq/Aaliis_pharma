"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aaliispharma.com";

/** Phone-only shortcut. On a product page the message links that product. */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const message = pathname.startsWith("/products/")
    ? `Hello Aaliis Pharmaceuticals, I have a business enquiry about this product: ${siteUrl}${pathname}`
    : "Hello Aaliis Pharmaceuticals, I have a business enquiry.";

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (opens in a new tab)"
      className="md:hidden fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brand-forest-800 text-white shadow-lg ring-2 ring-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-teal-400"
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </a>
  );
}
