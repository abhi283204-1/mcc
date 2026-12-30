import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us – Family Car Workshop Since 1993 | Mittal Car Care",
  description: "Mittal Car Care is a family-run multi-brand car workshop at Raj Bagh, Sahibabad, Ghaziabad, serving car owners since 1993. Rated 4.9★ on Google.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
