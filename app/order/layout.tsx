import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Confirmed | Mittal Car Care",
  description: "Your Mittal Car Care booking details.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
