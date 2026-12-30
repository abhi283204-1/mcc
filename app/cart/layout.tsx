import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Booking | Mittal Car Care",
  description: "Review your selected car services and book your slot at Mittal Car Care.",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
