"use client";

import { Phone } from "lucide-react";

export default function MobileBottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-200 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-2 gap-2">
        <a href="tel:+919654700404" className="flex items-center justify-center gap-2 rounded-xl bg-[#0b46bf] py-3 text-[15px] font-semibold text-white active:scale-[0.98]">
          <Phone size={18} /> Call Now
        </a>
        <a href="https://wa.me/919654700404?text=Hi%20Mittal%20Car%20Care%2C%20I%20want%20to%20book%20a%20car%20service." target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-[15px] font-semibold text-white active:scale-[0.98]">
          <img src="/images/Icons/whatsapp.png" alt="" className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
