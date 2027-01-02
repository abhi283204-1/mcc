export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  image: string;
  imageAlt: string;
  service: { label: string; href: string };
  body: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "ppf-vs-ceramic-coating",
    title: "PPF vs Ceramic Coating: Which Is Right for Your Car in Delhi NCR?",
    description: "Paint protection film or ceramic coating? How they differ in protection, life, cost and care – explained by the Mittal Car Care detailing team in Sahibabad.",
    date: "2027-01-02",
    image: "/images/ba-seltos-ppf.jpg",
    imageAlt: "Kia Seltos before and after PPF at Mittal Car Care, Sahibabad",
    service: { label: "PPF & Ceramic Coating", href: "/services/car-detailing" },
    body: [
      { type: "p", text: "Almost every new-car owner who visits our Raj Bagh workshop asks the same question: should I get PPF or ceramic coating? Both keep your paint looking new, but they do very different jobs. Here is the simple version." },
      { type: "h2", text: "What is PPF (paint protection film)?" },
      { type: "p", text: "PPF is a clear, thick urethane film applied over the paint. It physically takes the hit from stone chips, minor scratches, key marks and bird droppings. Good films heal light swirl marks with heat from the sun. You can cover the full car or only high-impact areas like the bonnet, front bumper, mirrors and door edges." },
      { type: "h2", text: "What is ceramic coating?" },
      { type: "p", text: "Ceramic coating is a liquid layer that bonds to the paint and hardens. It gives a deep gloss and makes water and dirt slide off, so the car stays cleaner and is easier to wash. It resists fading from the sun and light chemical stains, but it does not stop stone chips or real scratches." },
      { type: "h2", text: "PPF vs ceramic coating at a glance" },
      { type: "table", head: ["", "PPF", "Ceramic coating"], rows: [
        ["Protects against", "Stone chips, scratches, swirl marks, stains", "UV fading, water spots, light stains, dirt build-up"],
        ["Look", "Gloss or matte finish, almost invisible", "Deep gloss and water beading"],
        ["Time at workshop", "About 6 days for a full car", "About 3 days"],
        ["Price at Mittal Car Care", "From ₹35,999 (full car)", "From ₹9,999"],
        ["Best for", "New cars, highway driving, premium paint", "Daily drivers who want shine and easy washing"],
      ]},
      { type: "h2", text: "Which should you choose?" },
      { type: "ul", items: [
        "Brand-new car and you want it to stay perfect for years: PPF, at least on the front.",
        "Lots of highway or Eastern Peripheral driving: PPF on the bonnet and bumper against stone chips.",
        "Car a few years old with some swirl marks: paint correction plus ceramic coating.",
        "You want the best of both: PPF on the front and ceramic coating on the rest (or on top of the film).",
      ]},
      { type: "h2", text: "How to look after it" },
      { type: "p", text: "Wait a week before the first wash. Use a pH-neutral shampoo and a microfibre mitt, avoid automatic brush washes, and dry with a clean microfibre towel. Come in for a check-up and top-up wash every few months so we can inspect edges and gloss." },
      { type: "p", text: "Not sure which suits your car? Send a photo of your car on WhatsApp to 96547 00404 and we will suggest the right option and price – or book a free inspection at our Raj Bagh, Sahibabad workshop." },
    ],
  },
  {
    slug: "car-insurance-claim-process",
    title: "Car Insurance Claim at a Workshop: Step by Step (with Documents List)",
    description: "How a cashless car insurance claim works after an accident – documents, survey, repair and delivery – explained by Mittal Car Care, Sahibabad.",
    date: "2027-01-02",
    image: "/images/ba-baleno-dent-paint.jpg",
    imageAlt: "Maruti Baleno accident repair before and after at Mittal Car Care, Sahibabad",
    service: { label: "Insurance Claims", href: "/services/insurance-claims" },
    body: [
      { type: "p", text: "An accident is stressful enough without insurance paperwork. At Mittal Car Care we handle cashless and reimbursement claims every week. This is how the process works, so you know what to expect." },
      { type: "h2", text: "Cashless or reimbursement?" },
      { type: "p", text: "In a cashless claim, your insurer pays the workshop directly and you pay only your share (such as the compulsory deductible and any depreciation not covered by your policy). In a reimbursement claim, you pay the workshop first and the insurer pays you back after approval. Cashless is usually easier if the workshop works with your insurer – ask us before you tow the car." },
      { type: "h2", text: "Step by step" },
      { type: "ol", items: [
        "Inform your insurer as soon as possible after the accident (app, website or helpline) and note the claim number.",
        "Bring or tow the car to the workshop. Don’t get repairs done before the survey.",
        "We prepare a repair estimate with photos and share it with the insurer.",
        "The insurer’s surveyor inspects the car (at the workshop) and approves the repair.",
        "We repair the car using genuine or approved parts, with colour-matched paint.",
        "After the final inspection, you pay your share, sign the satisfaction note and take your car home.",
      ]},
      { type: "h2", text: "Documents you will need" },
      { type: "ul", items: [
        "Insurance policy copy",
        "Registration certificate (RC)",
        "Driving licence of the person driving at the time",
        "Claim form (we help you fill it)",
        "FIR copy – only for theft, major accidents or third-party injury",
        "Cancelled cheque / bank details for reimbursement claims",
      ]},
      { type: "h2", text: "Tips to avoid claim delays" },
      { type: "ul", items: [
        "Take photos of the damage and the spot before moving the car, if it is safe.",
        "Tell the insurer the exact date, time and place – details should match everywhere.",
        "Check if your policy has zero depreciation and engine protection add-ons; they change what you pay.",
        "Small scratches may cost less to pay yourself than to lose your no-claim bonus – ask us to compare.",
      ]},
      { type: "p", text: "Had an accident in Sahibabad, Ghaziabad or East Delhi? Call or WhatsApp 96547 00404. We can arrange towing, talk to your insurer and keep you updated with photos until the car is ready." },
    ],
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
