import type { FAQ } from "@/components/seo/FAQBlock";

const common: FAQ[] = [
  { q: "Do you offer free pickup and drop?", a: "Yes. We offer free pickup and drop across Sahibabad, Ghaziabad and nearby East Delhi. Call or WhatsApp 96547 00404 to book a slot." },
  { q: "What are your working hours?", a: "Monday and Wednesday to Sunday, 9:30 AM to 7:00 PM. We are closed on Tuesday." },
];

export const SERVICE_FAQS: Record<string, FAQ[]> = {
  "car-services": [
    { q: "How much does a car service cost at Mittal Car Care?", a: "Periodic service packages start from ₹2,099 for a Basic Service (about 4 hours). Standard and Comprehensive packages cover more checks and parts. The final price depends on your car model and the parts needed – we share an estimate before starting." },
    { q: "How long does a car service take?", a: "A Basic Service takes about 4 hours and a Standard Service about 6 hours. Major repairs can take 1–2 days; we tell you the timeline before we start." },
    { q: "Do you service all car brands?", a: "Yes. We are a multi-brand workshop for Maruti Suzuki, Hyundai, Tata, Mahindra, Kia, Honda, Toyota, MG and more." },
    { q: "Will servicing at a multi-brand workshop affect my warranty?", a: "Servicing with the right oil grade and genuine or OEM-grade parts, with proper records, keeps your car healthy. If your car is still under the maker's warranty, tell us and we will advise what to keep at the authorised centre." },
    ...common,
  ],
  "denting-painting": [
    { q: "How much does denting and painting cost?", a: "Single panels start from about ₹2,499 (front bumper) and ₹2,999 (bonnet), depending on the car and damage. Full-body paint and accident repairs are quoted after inspection." },
    { q: "How long does panel painting take?", a: "Most single-panel jobs take about 24 hours. Full-body paint or major accident work takes several days." },
    { q: "Will the new paint match my car's colour?", a: "Yes. We use computer colour matching and paint in a dedicated paint booth, so the repaired panel matches the rest of the car." },
    { q: "Can this be done through insurance?", a: "Yes. Accident damage can be repaired through a cashless or reimbursement insurance claim – we handle the survey and paperwork." },
    ...common,
  ],
  "insurance-claims": [
    { q: "Do you offer cashless insurance claims?", a: "Yes. We handle cashless and reimbursement claims. Call us with your insurer's name and we will confirm the process before you bring the car." },
    { q: "What documents do I need for a car insurance claim?", a: "Usually the policy copy, RC, driving licence of the driver, and the claim form. An FIR is needed only for theft, major accidents or third-party injury." },
    { q: "How long does an insurance claim repair take?", a: "After the surveyor approves the estimate, most repairs take 2–7 days depending on parts and damage. We keep you updated with photos." },
    { q: "What do I pay in a cashless claim?", a: "You pay the compulsory deductible and any depreciation your policy doesn't cover. With a zero-depreciation add-on, your share is usually much lower." },
    ...common,
  ],
  "ac-service-repair": [
    { q: "How much does car AC service cost?", a: "Regular AC Service starts from ₹2,499 and High Performance AC Service from ₹3,499, including gas top-up within the package limit. Repairs like compressor or cooling coil work are quoted after inspection." },
    { q: "Why is my car AC not cooling?", a: "Common causes are low gas due to a leak, a dirty condenser or cabin filter, a weak compressor or a cooling fan problem. We do a free AC inspection to find the exact cause." },
    { q: "How often should I service my car AC?", a: "We recommend a regular AC service every 5,000 km or 3 months before summer, and a deep service once a year." },
    { q: "How long does AC service take?", a: "Regular AC service takes about 4 hours; High Performance AC service about 8 hours." },
    ...common,
  ],
  "car-detailing": [
    { q: "What is the difference between PPF and ceramic coating?", a: "PPF is a clear film that physically protects paint from stone chips and scratches. Ceramic coating adds gloss and makes the car easier to clean, but doesn't stop chips. Read our full PPF vs ceramic coating guide on the blog." },
    { q: "How much does ceramic coating cost?", a: "Ceramic coating starts from ₹9,999 and takes about 3 days. Full-car PPF starts from ₹35,999 and takes about 6 days. Prices depend on car size and paint condition." },
    { q: "How long does ceramic coating last?", a: "Our ceramic coating comes with a 1-year warranty. With proper washing and periodic top-ups it keeps its gloss and water beading for longer." },
    { q: "Can ceramic coating be applied on an old car?", a: "Yes, after paint correction (rubbing and polishing) to remove swirl marks, so the coating locks in a clean finish." },
    ...common,
  ],
  "car-inspections": [
    { q: "What is computer car scanning?", a: "We connect a diagnostic scanner to your car's computer (OBD port) to read fault codes and live data from the engine, gearbox, ABS, airbags and sensors, so the real cause is found before any parts are changed." },
    { q: "How much does engine scanning cost?", a: "Engine scanning starts from ₹599 and a full car inspection / diagnostics from ₹499. A second-hand car inspection is ₹1,999." },
    { q: "Should I get a used car inspected before buying?", a: "Yes. Our second-hand car inspection checks engine, gearbox, accident history signs, electricals and underbody, so you know what you are buying." },
    { q: "My check engine light is on – is it safe to drive?", a: "A steady light means get it scanned soon; a flashing light means stop and call us. Scanning tells us exactly which system has the fault." },
    ...common,
  ],
};
