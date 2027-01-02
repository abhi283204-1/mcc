import type { Metadata } from "next";
import AreaPage from "@/components/seo/AreaPage";
import { getArea } from "@/lib/areas";

export const metadata: Metadata = {
  title: "Car Service & Repair in Sahibabad | Mittal Car Care",
  description: "Multi-brand car service, denting-painting, AC repair, PPF and insurance claims for Sahibabad with free pickup & drop. Since 1993, 4.9★ on Google. Call 96547 00404.",
  alternates: { canonical: "/car-service-sahibabad" },
};

export default function Page() {
  return <AreaPage area={getArea("sahibabad")} />;
}
