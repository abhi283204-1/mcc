import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/Footer";
import ServiceCategoryTabs from "@/components/ac-service/ServiceCategoryTabs";
import PackageCard from "@/components/ac-service/PackageCard";
import CarBrandGrid from "@/components/ac-service/CarBrandGrid";
// VideoReviews import removed — hidden until real videos are ready
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import Areas from "@/components/sections/Areas";
import {
  getMccServices,
  getActiveMccService,
  mergePackageWithMccService,
  type MccPackage,
} from "@/lib/mcc-api";

export const metadata: Metadata = {
  title: "Car Tyres & Wheel Alignment in Ghaziabad | Mittal Car Care",
  description: "Car tyre replacement, computerised wheel alignment and balancing at Raj Bagh, Sahibabad, Ghaziabad. All car brands. Call 96547 00404.",
};

const apolloTyres = [
  {
    name: "Apollo Alnac 4GS",
    duration: "Fitting Included",
    warranty: "5 Years Warranty",
    details: 110,
    recommended: true,
    badge: "RECOMMENDED",
    description: "Size - 175/65 R15 84H • Tubeless",
    includes: ["Tyre Fitting", "Wheel Balancing", "Valve Replacement", "Old Tyre Disposal"],
    price: 3999,
    originalPrice: 4799,
    image: "/images/appolo-tyre.jpeg",
  },
];

const mrfTyres = [
  {
    name: "MRF ZVTV",
    duration: "Fitting Included",
    warranty: "6 Years Warranty",
    details: 115,
    recommended: false,
    description: "Size - 175/65 R15 84TL • Tubeless",
    includes: ["Tyre Fitting", "Wheel Balancing", "Valve Replacement", "Old Tyre Disposal"],
    price: 4299,
    originalPrice: 5199,
    image: "/images/mrfzvtv.jpeg",
  },
];

const jkTyres = [
  {
    name: "JK UX Royale",
    duration: "Fitting Included",
    warranty: "5 Years Warranty",
    details: 110,
    recommended: false,
    description: "Size - 175/65 R15 • Tubeless",
    includes: ["Tyre Fitting", "Wheel Balancing", "Valve Replacement", "Old Tyre Disposal"],
    price: 3499,
    originalPrice: 4299,
    image: "/images/jktyre.jpeg",
  },
];

const bridgestoneTyres = [
  {
    name: "Bridgestone B290",
    duration: "Fitting Included",
    warranty: "5 Years Warranty",
    details: 110,
    recommended: false,
    description: "Size - 175/65 R15 84T • Tubeless",
    includes: ["Tyre Fitting", "Wheel Balancing", "Valve Replacement", "Old Tyre Disposal"],
    price: 4499,
    originalPrice: 5299,
    image: "/images/bringstone.jpeg",
  },
  {
    name: "Bridgestone B250",
    duration: "Fitting Included",
    warranty: "5 Years Warranty",
    details: 115,
    recommended: false,
    description: "Size - 175/65 R15 87H • Tubeless",
    includes: ["Tyre Fitting", "Wheel Balancing", "Valve Replacement", "Old Tyre Disposal"],
    price: 4799,
    originalPrice: 5699,
    image: "/images/bringstone.jpeg",
  },
];

const goodyearTyres = [
  {
    name: "GoodYear Assurance TripleMax",
    duration: "Fitting Included",
    warranty: "5 Years Warranty",
    details: 110,
    recommended: false,
    description: "Size - 175/65 R15 88S • Tubeless",
    includes: ["Tyre Fitting", "Wheel Balancing", "Valve Replacement", "Old Tyre Disposal"],
    price: 4199,
    originalPrice: 4999,
    image: "/images/goodyear.jpeg",
  },
];

const wheelCare = [
  {
    name: "Complete Wheel Care",
    duration: "Takes 4 Hours",
    warranty: "1 Month Warranty",
    details: 120,
    recommended: false,
    badge: "EVERY 5000 KMS / 6 MONTHS",
    description: "Alignment, balancing & rotation included",
    includes: ["Wheel Alignment", "Wheel Balancing", "Tyre Rotation", "Tyre Pressure Check", "Visual Inspection"],
    price: 1049,
    originalPrice: 1499,
    image: "/images/wheelcare.jpeg",
  },
  {
    name: "Mud Flaps",
    duration: "Takes 2 Hours",
    warranty: "No Warranty",
    details: 90,
    recommended: false,
    description: "Enhanced durability - Set of 4",
    includes: ["Old Flap Removal (if any)", "New Mud Flap Fitting", "Alignment Check"],
    price: 599,
    originalPrice: 899,
    image: "/images/mudflaps.jpeg",
  },
];

export default async function TyresWheelCarePage() {

  const mccServices = await getMccServices();

  const mergeActivePackages = (packages: MccPackage[]): MccPackage[] =>
    packages
      .map((pkg) => {
        const service = getActiveMccService(pkg.name, mccServices);
        return mergePackageWithMccService(pkg, service);
      })
      .filter((pkg) => {
        const service = getActiveMccService(pkg.name, mccServices);
        return service !== null;
      });

  const mergedApolloTyres = mergeActivePackages(apolloTyres);
  const mergedMrfTyres = mergeActivePackages(mrfTyres);
  const mergedJkTyres = mergeActivePackages(jkTyres);
  const mergedBridgestoneTyres = mergeActivePackages(bridgestoneTyres);
  const mergedGoodyearTyres = mergeActivePackages(goodyearTyres);
  const mergedWheelCare = mergeActivePackages(wheelCare);
  return (
    <>
      <Navbar />
      <main className="pt-[96px] sm:pt-[108px] bg-white min-h-screen">
        <ServiceCategoryTabs />

        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-10">
            {/* LEFT COLUMN */}
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
                Tyres & Wheel Care in Delhi NCR
              </h1>
              <p className="text-gray-500 text-[15px] mb-8">
                Your trusted local <span className="font-semibold text-gray-900">tyre & wheel care specialist</span> serving Delhi NCR with top brand tyres and complete wheel care services.
              </p>

              {/* Apollo */}
              <h2 className="text-xl font-bold text-gray-900 mb-4">Apollo</h2>
              <div className="space-y-4 mb-10">
                {mergedApolloTyres.map((pkg) => (
                  <PackageCard key={pkg.name} {...pkg} />
                ))}
              </div>

              {/* MRF */}
              <h2 className="text-xl font-bold text-gray-900 mb-4">MRF</h2>
              <div className="space-y-4 mb-10">
                {mergedMrfTyres.map((pkg) => (
                  <PackageCard key={pkg.name} {...pkg} />
                ))}
              </div>

              {/* JK */}
              <h2 className="text-xl font-bold text-gray-900 mb-4">JK</h2>
              <div className="space-y-4 mb-10">
                {mergedJkTyres.map((pkg) => (
                  <PackageCard key={pkg.name} {...pkg} />
                ))}
              </div>

              {/* Bridgestone */}
              <h2 className="text-xl font-bold text-gray-900 mb-4">Bridgestone</h2>
              <div className="space-y-4 mb-10">
                {mergedBridgestoneTyres.map((pkg) => (
                  <PackageCard key={pkg.name} {...pkg} />
                ))}
              </div>

              {/* GoodYear */}
              <h2 className="text-xl font-bold text-gray-900 mb-4">GoodYear</h2>
              <div className="space-y-4 mb-10">
                {mergedGoodyearTyres.map((pkg) => (
                  <PackageCard key={pkg.name} {...pkg} />
                ))}
              </div>

              {/* Wheel Care Services */}
              <h2 className="text-xl font-bold text-gray-900 mb-4">Wheel Care Services</h2>
              <div className="space-y-4">
                {mergedWheelCare.map((pkg) => (
                  <PackageCard key={pkg.name} {...pkg} />
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN - Car Brand Grid */}
            <div className="hidden lg:block">
              <CarBrandGrid />
            </div>
          </div>
        </div>
        {/* <VideoReviews /> — hidden until real videos are ready */}
        <Testimonials />
        <Process />
        <Areas />
      </main>
      <Footer />
    </>
  );
}
