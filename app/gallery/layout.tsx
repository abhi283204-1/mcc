import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Workshop Photos & Work Gallery | Mittal Car Care",
  description: "See our workshop, paint booth, detailing bay and before/after photos of real cars repaired at Mittal Car Care, Raj Bagh, Sahibabad, Ghaziabad.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
