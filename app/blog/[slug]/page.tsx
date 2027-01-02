import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import CallStrip from "@/components/seo/CallStrip";
import { POSTS, getPost, type Block } from "@/lib/blog";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: `${p.title.length > 50 ? p.title.split(":")[0] : p.title} | Mittal Car Care`,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { title: p.title, description: p.description, images: [p.image], type: "article" },
  };
}

function Render({ b }: { b: Block }) {
  switch (b.type) {
    case "h2": return <h2 className="text-xl md:text-2xl font-bold text-gray-900 mt-8 mb-3">{b.text}</h2>;
    case "p": return <p className="text-[16px] leading-relaxed text-gray-700 mb-4">{b.text}</p>;
    case "ul": return <ul className="list-disc pl-6 space-y-2 text-[16px] text-gray-700 mb-4">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol": return <ol className="list-decimal pl-6 space-y-2 text-[16px] text-gray-700 mb-4">{b.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "table": return (
      <div className="overflow-x-auto mb-4"><table className="w-full text-left text-[15px] border border-gray-200 bg-white">
        <thead className="bg-gray-100"><tr>{b.head.map((h, i) => <th key={i} className="p-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, i) => <tr key={i} className="border-t border-gray-200">{r.map((c, j) => <td key={j} className={`p-3 ${j === 0 ? "font-semibold" : ""}`}>{c}</td>)}</tr>)}</tbody>
      </table></div>
    );
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) notFound();
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description,
    datePublished: p.date, dateModified: p.date, image: `https://www.mittalcarcare.com${p.image}`,
    author: { "@type": "Organization", name: "Mittal Car Care" },
    publisher: { "@type": "Organization", name: "Mittal Car Care", logo: { "@type": "ImageObject", url: "https://www.mittalcarcare.com/icon.png" } },
    mainEntityOfPage: `https://www.mittalcarcare.com/blog/${p.slug}`,
  };
  return (
    <>
      <Navbar />
      <main className="pt-[96px] sm:pt-[108px] bg-gray-50 min-h-screen">
        <article className="mx-auto max-w-[780px] px-4 md:px-6 py-10">
          <nav className="text-sm text-gray-500 mb-4"><a href="/" className="hover:text-primary">Home</a> › <a href="/blog" className="hover:text-primary">Blog</a></nav>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 leading-tight">{p.title}</h1>
          <p className="text-sm text-gray-500 mb-6">Mittal Car Care, Raj Bagh, Sahibabad · {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
          <div className="rounded-2xl overflow-hidden bg-gray-900 mb-8 aspect-[4/3]"><img src={p.image} alt={p.imageAlt} className="h-full w-full object-contain" /></div>
          {p.body.map((b, i) => <Render key={i} b={b} />)}
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6">
            <p className="font-bold text-gray-900 mb-3">Need help with your car?</p>
            <CallStrip note={`Related service: ${p.service.label}`} />
            <a href={p.service.href} className="mt-3 inline-block font-semibold text-primary hover:underline">See {p.service.label} →</a>
          </div>
        </article>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
