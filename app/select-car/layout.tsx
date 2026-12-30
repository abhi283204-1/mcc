import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Car Service Online | Mittal Car Care",
  description: "Choose your car brand and model to see service prices and book online at Mittal Car Care, Raj Bagh, Sahibabad, Ghaziabad.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
