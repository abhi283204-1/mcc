import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Car Care Tips & Guides | Mittal Car Care Blog",
  description: "Practical car care guides from Mittal Car Care, Sahibabad: PPF vs ceramic coating, insurance claims, AC care, servicing and more.",
  alternates: { canonical: "/blog" },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[96px] sm:pt-[108px] bg-gray-50 min-h-screen">
        <div className="mx-auto max-w-[1100px] px-4 md:px-6 py-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">Car Care Tips &amp; Guides</h1>
          <p className="text-gray-600 mb-8">Straight answers from our workshop in Raj Bagh, Sahibabad.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {POSTS.map((p) => (
              <a key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-primary">
                <div className="aspect-[16/9] bg-gray-900 overflow-hidden"><img src={p.image} alt={p.imageAlt} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
                <div className="p-5">
                  <p className="text-xs text-gray-500 mb-1">{fmt(p.date)} · {p.service.label}</p>
                  <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary">{p.title}</h2>
                  <p className="mt-2 text-[15px] text-gray-600">{p.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
