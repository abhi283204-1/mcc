import type { FAQ } from "@/components/seo/FAQBlock";

export type Area = {
  slug: string;
  name: string;
  region: string; // "Ghaziabad" | "East Delhi"
  intro: string;
  reach: string;
  landmarks: string[];
  popular: string[];
  faqs: FAQ[];
};

const commonFaqs = (name: string): FAQ[] => [
  { q: `Do you offer free pickup and drop in ${name}?`, a: `Yes. We pick up your car from your home or office in ${name} and drop it back after the work, free of cost. Call or WhatsApp 96547 00404 to book a pickup slot.` },
  { q: "What are your working hours?", a: "Monday and Wednesday to Sunday, 9:30 AM to 7:00 PM. We are closed on Tuesday. WhatsApp messages sent after hours are answered the next morning." },
  { q: "Do you work on all car brands?", a: "Yes. We are a multi-brand workshop and service Maruti Suzuki, Hyundai, Tata, Mahindra, Kia, Honda, Toyota, MG and other brands, using genuine or OEM-grade parts." },
  { q: "Can you handle my insurance claim?", a: "Yes. We handle cashless and reimbursement claims for accident repair, including the survey, paperwork and repair, so you only deal with one place." },
];

export const AREAS_DATA: Area[] = [
  {
    slug: "sahibabad", name: "Sahibabad", region: "Ghaziabad",
    intro: "Mittal Car Care is based in Raj Bagh, Sahibabad, so Sahibabad car owners are right next door. Drive in for a quick check, or we collect your car and bring it back the same day for most jobs.",
    reach: "Our workshop is at S-5 Vrindavan Garden, Raj Bagh, Sahibabad – a few minutes from anywhere in Sahibabad, Rajendra Nagar and Shyam Park.",
    landmarks: ["Raj Bagh", "Rajendra Nagar", "Sahibabad Industrial Area", "Shyam Park", "Sahibabad Sabzi Mandi"],
    popular: ["Periodic car service", "Denting & painting", "Car AC repair", "Computer car scanning"],
    faqs: [{ q: "Where exactly is your workshop in Sahibabad?", a: "S-5 Vrindavan Garden, Raj Bagh, Sahibabad, Ghaziabad, Uttar Pradesh 201006. Search “Mittal Car Care” on Google Maps for directions." }, ...commonFaqs("Sahibabad")],
  },
  {
    slug: "shalimar-garden", name: "Shalimar Garden", region: "Ghaziabad",
    intro: "Shalimar Garden is our neighbouring colony, and many of our regular customers live here. Get your car serviced, repaired or detailed without a long drive.",
    reach: "From Shalimar Garden and Shalimar Garden Extension, the workshop in Raj Bagh, Sahibabad is a short drive away.",
    landmarks: ["Shalimar Garden Main", "Shalimar Garden Extension 1 & 2", "Raj Bagh"],
    popular: ["Car service & oil change", "Car wash & spa", "Battery replacement", "Dent & scratch repair"],
    faqs: commonFaqs("Shalimar Garden"),
  },
  {
    slug: "vaishali", name: "Vaishali", region: "Ghaziabad",
    intro: "Car owners in Vaishali choose Mittal Car Care for honest multi-brand service, PPF and ceramic coating, and insurance claim repairs – with free pickup and drop so you don’t lose a working day.",
    reach: "From Vaishali sectors 1–6 and the Vaishali Metro area, the workshop in Raj Bagh, Sahibabad is a short drive.",
    landmarks: ["Vaishali Metro Station", "Vaishali sectors 1–6", "Kaushambi", "Vasundhara"],
    popular: ["PPF & ceramic coating", "Insurance claim repair", "Periodic service", "Car AC service"],
    faqs: commonFaqs("Vaishali"),
  },
  {
    slug: "indirapuram", name: "Indirapuram", region: "Ghaziabad",
    intro: "Indirapuram drivers get dealer-level work at a family workshop: computer scanning, denting-painting with colour matching, and coating for new cars. We pick up from your society gate.",
    reach: "We collect cars from all Indirapuram khands – Niti Khand, Ahinsa Khand, Nyay Khand, Shakti Khand, Abhay Khand – and bring them back after the job.",
    landmarks: ["Shipra Mall", "Indirapuram Habitat Centre", "Niti Khand", "Ahinsa Khand", "Nyay Khand"],
    popular: ["Ceramic coating for new cars", "Denting & painting", "Computer car scanning", "Car accessories fitting"],
    faqs: commonFaqs("Indirapuram"),
  },
  {
    slug: "dilshad-garden", name: "Dilshad Garden", region: "East Delhi",
    intro: "Mittal Car Care earlier ran a workshop in Dilshad Garden and now works from a larger workshop in Raj Bagh, just across the border. Many Dilshad Garden families have trusted us with their cars for years.",
    reach: "From Dilshad Garden, cross the Delhi–UP border on GT Road to reach Raj Bagh, Sahibabad. Pickup and drop is free.",
    landmarks: ["Dilshad Garden Metro Station", "GTB Hospital area", "Dilshad Colony", "Jhilmil"],
    popular: ["Periodic car service", "Accident repair & insurance claims", "Car AC repair", "Clutch & suspension work"],
    faqs: [{ q: "Did Mittal Car Care move from Dilshad Garden?", a: "Yes. The workshop now operates from S-5 Vrindavan Garden, Raj Bagh, Sahibabad – a short drive across the border – with more space, a paint booth and the same family team." }, ...commonFaqs("Dilshad Garden")],
  },
  {
    slug: "shahdara", name: "Shahdara", region: "East Delhi",
    intro: "Shahdara car owners get multi-brand service, repairs and bodywork at fair prices, with free pickup and drop from home.",
    reach: "From Shahdara, take GT Road towards the UP border to reach Raj Bagh, Sahibabad.",
    landmarks: ["Shahdara Metro Station", "GT Road", "Mansarovar Park", "Welcome"],
    popular: ["Car service & repair", "Denting & painting", "Battery & tyres", "Car wash & spa"],
    faqs: commonFaqs("Shahdara"),
  },
  {
    slug: "vivek-vihar", name: "Vivek Vihar", region: "East Delhi",
    intro: "Vivek Vihar customers come to Mittal Car Care for detailing, PPF and careful bodywork on premium cars, along with regular servicing for every brand.",
    reach: "From Vivek Vihar, Raj Bagh in Sahibabad is a short drive across the Delhi–UP border. We also collect and return your car.",
    landmarks: ["Vivek Vihar Phase 1 & 2", "Jhilmil", "Karkardooma", "Anand Vihar"],
    popular: ["PPF & ceramic coating", "Rubbing & polishing", "Denting & painting", "Periodic service"],
    faqs: commonFaqs("Vivek Vihar"),
  },
];

export const getArea = (slug: string) => AREAS_DATA.find((a) => a.slug === slug)!;
