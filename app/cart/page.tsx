"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import { getMccServices, getActiveMccService, } from "@/lib/mcc-api";
import { X, ShieldCheck, ChevronRight, ArrowRight, MapPin, ArrowLeft } from "lucide-react";
import { track } from "@/lib/track";

// Shape of a coupon returned by GET /mcc/v1/coupons
interface AvailableCoupon {
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  max_discount: number | null;
  min_order: number | null;
  expiry_date: string | null;
}

/** Format a coupon's headline discount text, e.g. "25% OFF" or "₹500 OFF" */
function formatCouponHeadline(coupon: AvailableCoupon): string {
  if (coupon.discount_type === "percentage") {
    return `${coupon.discount_value}% OFF`;
  }
  return `₹${coupon.discount_value.toFixed(0)} OFF`;
}

export default function CartPage() {
  const { items, removeItem, total, selectedCar } = useCart();
  const router = useRouter();

  // Safety gate: checkout must always have a vehicle selected. This also
  // protects against old/deep links that bypass the normal booking journey.
  useEffect(() => {
    if (items.length > 0 && !selectedCar) {
      router.replace("/select-car?next=/cart");
    }
  }, [items.length, selectedCar, router]);
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState("5 - 6PM");
  const [step, setStep] = useState<"datetime" | "address" | "payment">("datetime");
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  // Available coupons fetched from WordPress
  const [availableCoupons, setAvailableCoupons] = useState<AvailableCoupon[]>([]);
  const [couponsLoading, setCouponsLoading] = useState(false);
  const [couponsError, setCouponsError] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [locality, setLocality] = useState("");
  const [flatNo, setFlatNo] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  // P0-2: prevent duplicate submissions
  const isSubmitting = useRef(false);

  // P1-6: saved address data (matches the address shown in the UI)
  const SAVED_ADDRESS = {
    locality: "Lalkuan, Lucknow, Uttar Pradesh, India",
    flatNo: "104",
  };

  // Use the browser's local calendar date. `toISOString()` converts to UTC and
  // can turn a selected Indian date into the previous day around midnight.
  const formatLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const days = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      date: d.getDate(),
      day: d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
      full: formatLocalDate(d),
    };
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-4">
        <div className="max-w-[1280px] mx-auto flex items-center gap-3">
          <ShieldCheck className="text-primary" size={28} />
          <h1 className="text-xl font-bold text-gray-900">Secure Checkout</h1>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* Logged In */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 mb-1">Logged In</h2>
              <p className="text-gray-500">
                {name || mobile
                  ? [name, mobile].filter(Boolean).join(" | ")
                  : "Please fill in your details below"}
              </p>
            </div>

            {/* Date & Time Section */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              {step === "datetime" ? (
                <div className="border-l-4 border-primary pl-4">
                  <h2 className="text-lg font-bold text-gray-900 mb-6">Select Date and Time of Service :</h2>
                  <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
                    {days.map((d, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(i)}
                        className={`flex flex-col items-center justify-center w-16 h-16 rounded-lg border-2 transition-all flex-shrink-0 ${
                          selectedDate === i ? "border-primary text-primary" : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        <span className="text-lg font-bold">{d.date}</span>
                        <span className="text-xs">{d.day}</span>
                      </button>
                    ))}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">Time Slot <span className="text-sm font-normal text-gray-500">(5 slots available)</span></h3>
                  <div className="mt-4 space-y-5">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">🌅</span>
                        <span className="font-semibold text-gray-800">Morning Slots</span>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {["9 - 10AM", "10 - 11AM"].map((slot) => (
                          <button key={slot} onClick={() => setSelectedSlot(slot)} className={`px-8 py-3 rounded-lg border-2 text-sm font-medium transition-all ${selectedSlot === slot ? "border-primary bg-primary/5 text-primary" : "border-gray-200 text-gray-600"}`}>{slot}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">☀️</span>
                        <span className="font-semibold text-gray-800">Afternoon Slots</span>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {["12 - 1PM", "1 - 2PM"].map((slot) => (
                          <button key={slot} onClick={() => setSelectedSlot(slot)} className={`px-8 py-3 rounded-lg border-2 text-sm font-medium transition-all ${selectedSlot === slot ? "border-primary bg-primary/5 text-primary" : "border-gray-200 text-gray-600"}`}>{slot}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl">🌇</span>
                        <span className="font-semibold text-gray-800">Evening Slots</span>
                      </div>
                      <button onClick={() => setSelectedSlot("5 - 6PM")} className={`px-8 py-3 rounded-lg border-2 text-sm font-medium transition-all ${selectedSlot === "5 - 6PM" ? "border-primary bg-primary/5 text-primary" : "border-gray-200 text-gray-600"}`}>5 - 6PM</button>
                    </div>
                  </div>
                  <div className="flex justify-end mt-8">
                    <button onClick={() => setStep("address")} className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3 rounded-lg flex items-center gap-2 transition-colors">
                      CONTINUE <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Select Date and Time of Service</h2>
                    <p className="text-gray-500 text-sm mt-1">Date: {days[selectedDate].full}</p>
                    <p className="text-gray-500 text-sm">Time: {selectedSlot}</p>
                  </div>
                  <button onClick={() => setStep("datetime")} className="text-primary font-bold text-sm hover:underline">CHANGE</button>
                </div>
              )}
            </div>

            {/* Address Section */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              {step === "address" ? (
                <div className="border-l-4 border-primary pl-4">
                  <h2 className="text-lg font-bold text-gray-900">Select/ Add Address</h2>
                  <p className="text-sm text-gray-500 mt-2 mb-4">Select from saved address or add a new address</p>

                  <h3 className="font-semibold text-gray-800 text-sm mb-3">Enter a New Address</h3>
                  <div className="space-y-4 mb-6">
                    <input
                      type="text"
                      placeholder="Enter Your Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      type="tel"
                      placeholder="Enter Mobile Number *"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      placeholder="Enter Locality *"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                    <input
                      type="text"
                      placeholder="Flat Number/Room Number/Suite(Optional)"
                      value={flatNo}
                      onChange={(e) => setFlatNo(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <h3 className="font-semibold text-gray-800 text-sm mb-3">Choose from Saved Addresses</h3>
                  <div className="border border-gray-200 rounded-lg p-4 max-w-xs">
                    <div className="flex items-start gap-2 mb-4">
                      <MapPin size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">Lalkuan, Lucknow, Uttar Pradesh, India, 104, ,</p>
                    </div>
                    <button
                      onClick={() => {
                        setLocality(SAVED_ADDRESS.locality);
                        setFlatNo(SAVED_ADDRESS.flatNo);
                      }}
                      className="border border-gray-800 text-gray-800 font-semibold text-sm px-6 py-2 rounded hover:bg-gray-50 transition-colors">
                      SELECT
                    </button>
                  </div>

                  <div className="flex justify-end mt-8">
                    <button onClick={() => setStep("payment")} className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3 rounded-lg flex items-center gap-2 transition-colors">
                      CONTINUE <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              ) : step === "payment" ? (
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Select/ Add Address</h2>
                    <p className="text-gray-500 text-sm mt-1">{locality || "Lalkuan, Lucknow, Uttar Pradesh, India"} {flatNo || "104"}</p>
                  </div>
                  <button onClick={() => setStep("address")} className="text-primary font-bold text-sm hover:underline">CHANGE</button>
                </div>
              ) : (
                <h2 className="text-lg font-bold text-gray-400">Select/ Add Address</h2>
              )}
            </div>

            {/* Payment Section */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              {step === "payment" ? (
                <div className="border-l-4 border-primary pl-4">
                  <h2 className="text-lg font-bold text-gray-900 mb-2">Payment</h2>
                  <p className="text-sm text-gray-500 mb-6">Select a payment method and place Order:</p>

                  <div className="space-y-4">
                    <label className="flex items-center justify-between py-3 cursor-pointer">
                      <span className="text-sm font-medium text-gray-800">Pay cash</span>
                      <input
                        type="radio"
                        name="payment"
                        value="cash"
                        checked={paymentMethod === "cash"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-5 h-5 accent-primary"
                      />
                    </label>
                    <label className="flex items-center justify-between py-3 cursor-pointer">
                      <div>
                        <span className="text-sm font-medium text-gray-800">Pay Online</span>
                        <p className="text-xs text-green-600 mt-0.5">Extra discount of Rs 200 on orders above 2000</p>
                      </div>
                      <input
                        type="radio"
                        name="payment"
                        value="online"
                        checked={paymentMethod === "online"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-5 h-5 accent-primary"
                      />
                    </label>
                  </div>

                  <div className="flex justify-end mt-8">
                    <button onClick={async () => {
                      // P0-2: prevent duplicate submissions
                      if (isSubmitting.current) return;
                      isSubmitting.current = true;

                      const orderTotal = Math.max(0, total - (appliedCoupon?.discount || 0));
                      const bookingDate = days[selectedDate].full;
                      const apiBaseUrl = process.env.NEXT_PUBLIC_MCC_API_URL?.replace(/\/$/, "");

                      try {
                        if (!apiBaseUrl) {
                          throw new Error("MCC API URL is not configured.");
                        }

                        if (!items.length) {
                          throw new Error("Your cart is empty.");
                        }

                        if (!selectedCar) {
                          throw new Error("Please select your car before placing the order.");
                        }

                        // The WP booking schema stores one service ID. Use the
                        // first cart service as the primary service and keep all
                        // cart items in notes so no selected service is lost.
                        const services = await getMccServices();
                        const primaryItem = items[0];
                        const primaryService = getActiveMccService(primaryItem.name, 
                         services
                        );

                        if (!primaryService) {
                          throw new Error(`Service "${primaryItem.name}" could not be found in the booking system.`);
                        }

                        const fuel = (selectedCar?.fuel || "").trim().toLowerCase();
                        const supportedFuelTypes = ["petrol", "diesel", "cng", "electric", "hybrid"];
                        const fuelType = supportedFuelTypes.includes(fuel) ? fuel : "";
                        const address = [locality.trim(), flatNo.trim()].filter(Boolean).join(", ");
                        const cartItemsNote = items
                          .map((item) => `${item.name} - ₹${item.price}`)
                          .join(", ");

                        // Create the real booking in WordPress before showing
                        // order success. This prevents a false-success order
                        // when the backend booking was not created.
                        const bookingResponse = await fetch(`${apiBaseUrl}/bookings`, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            customer_name: name.trim(),
                            customer_mobile: mobile.trim(),
                            locality: address,
                            booking_date: bookingDate,
                            time_slot: selectedSlot,
                            service_id: primaryService.id,
                            cart_items: items.map((item) => ({
                              id: item.id,
                            })),
                            vehicle_brand: selectedCar?.brand || "",
                            vehicle_model: selectedCar?.model || "",
                            fuel_type: fuelType,
                            total_amount: orderTotal,
                            coupon_code: appliedCoupon?.code || "",
                            coupon_discount: appliedCoupon?.discount || 0,
                            payment_method: paymentMethod,
                            vehicle_number: "",
                            notes: `Cart services: ${cartItemsNote}`,
                          }),
                        });

                        let bookingResult: { success?: boolean; booking_id?: number; message?: string; total_amount?: number; cart_subtotal?: number; coupon_code?: string; coupon_discount?: number } = {};
                        try {
                          bookingResult = await bookingResponse.json();
                        } catch {
                          // Keep the HTTP error below as the source of truth.
                        }

                        if (!bookingResponse.ok || !bookingResult.success) {
                          throw new Error(bookingResult.message || `Booking creation failed (HTTP ${bookingResponse.status}).`);
                        }
                        track("booking_submitted", { value: bookingResult.total_amount ?? 0, currency: "INR", items: items.length });

                        // Build order payload for the existing email flow.
                        const orderData = {
                          car: selectedCar ? `${selectedCar.brand} ${selectedCar.model} (${selectedCar.fuel})` : "Not selected",
                          items: items.map(i => ({ name: i.name, price: i.price })),
                          date: bookingDate,
                          timeSlot: selectedSlot,
                          address: `${name ? name + " | " : ""}${mobile ? mobile + " | " : ""}${address}`.trim(),
                          paymentMethod,
                          total: orderTotal,
                        };

                        // Email failure is non-blocking after the WP booking exists.
                        try {
                          await fetch("/api/send-order", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(orderData),
                          });
                        } catch {
                          console.warn("Order email could not be sent. Continuing with WhatsApp flow.");
                        }

                        // Open WhatsApp order message (existing flow — preserved).
                        const message = `New Order - Mittal Car Care%0A%0AName: ${name}%0AMobile: ${mobile}%0ACar: ${selectedCar ? `${selectedCar.brand} ${selectedCar.model} (${selectedCar.fuel})` : "Not selected"}%0AServices: ${items.map(i => `${i.name} - ₹${i.price}`).join(", ")}%0ADate: ${bookingDate}%0ATime: ${selectedSlot}%0AAddress: ${address}%0APayment: ${paymentMethod}%0ATotal: ₹${orderTotal}%0ABooking ID: ${bookingResult.booking_id || "N/A"}`;
                        window.open(`https://wa.me/919654700404?text=${message}`, "_blank");

                        // Pass customer name to the order confirmation page via
                        // sessionStorage. Mobile is intentionally NOT stored here.
                        if (name.trim()) {
                          sessionStorage.setItem("mcc_customer_name", name.trim());
                        }

                        // Store the server-authoritative financial figures so the
                        // Order Confirmation page can display them without relying
                        // on local cart state (which does not survive navigation).
                        sessionStorage.setItem("mcc_order_total",            String(bookingResult.total_amount    ?? orderTotal));
                        sessionStorage.setItem("mcc_order_subtotal",         String(bookingResult.cart_subtotal   ?? total));
                        sessionStorage.setItem("mcc_order_coupon_discount",  String(bookingResult.coupon_discount ?? 0));
                        sessionStorage.setItem("mcc_order_coupon_code",      bookingResult.coupon_code            ?? "");
                        sessionStorage.setItem("mcc_order_booking_id",       String(bookingResult.booking_id      ?? ""));

                        router.push("/order");
                      } catch (error) {
                        console.error("Booking submission failed:", error);
                        window.alert(error instanceof Error ? error.message : "Booking could not be created. Please try again.");
                      } finally {
                        isSubmitting.current = false;
                      }
                    }} className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3 rounded-lg flex items-center gap-2 transition-colors">
                      Place Order <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              ) : (
                <h2 className="text-lg font-bold text-gray-400">Payment</h2>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN - Cart Summary */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Cart</h2>
              {selectedCar && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-500">Selected Car</p>
                  <p className="font-semibold text-gray-900 text-sm">{selectedCar.brand} {selectedCar.model} ({selectedCar.fuel})</p>
                </div>
              )}
              <div className="space-y-3 mb-4">
                {items.length === 0 && <p className="text-gray-400 text-sm">Your cart is empty</p>}
                {items.map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-800">{item.name}</span>
                    <div className="flex items-center gap-2">
                      {item.originalPrice && <span className="text-xs text-gray-400 line-through">₹{item.originalPrice}</span>}
                      <span className="text-sm font-bold text-gray-900">₹ {item.price}</span>
                      <button onClick={() => removeItem(item.name)} className="text-gray-400 hover:text-red-500"><X size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Apply Coupon */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between py-3 px-4 border border-gray-200 rounded-lg mb-4 bg-green-50">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎟️</span>
                    <span className="font-semibold text-gray-800">{appliedCoupon.code} - Coupon Applied</span>
                  </div>
                  <button onClick={() => setAppliedCoupon(null)} className="text-gray-400 hover:text-red-500"><X size={16} /></button>
                </div>
              ) : (
                <button onClick={() => {
                  setCouponError("");
                  setShowCoupon(true);
                  // Fetch available coupons when the panel opens (lazy load)
                  const apiBaseUrl = process.env.NEXT_PUBLIC_MCC_API_URL?.replace(/\/$/, "");
                  if (apiBaseUrl && availableCoupons.length === 0 && !couponsLoading) {
                    setCouponsLoading(true);
                    setCouponsError("");
                    fetch(`${apiBaseUrl}/coupons`)
                      .then((r) => r.json())
                      .then((data: AvailableCoupon[]) => {
                        setAvailableCoupons(Array.isArray(data) ? data : []);
                      })
                      .catch(() => {
                        setCouponsError("Could not load available coupons.");
                      })
                      .finally(() => setCouponsLoading(false));
                  }
                }} className="w-full flex items-center justify-between py-3 px-4 border border-gray-200 rounded-lg mb-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎟️</span>
                    <span className="font-semibold text-gray-800">Apply Coupon</span>
                  </div>
                  <ChevronRight size={18} className="text-gray-400" />
                </button>
              )}

              {/* Bill Details */}
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-bold text-gray-900 mb-3">Bill Details</h3>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Item Total</span>
                  <span>₹ {total}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-sm text-green-600 mb-2">
                    <span>Coupon Discount</span>
                    <span>- ₹ {appliedCoupon.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-gray-900 text-base pt-3 border-t border-gray-200">
                  <span>You Pay</span>
                  <span>₹ {Math.max(0, total - (appliedCoupon?.discount || 0)).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coupon Sidebar */}
      {showCoupon && (
        <>
          <div className="fixed inset-0 bg-black/40 z-50" onClick={() => setShowCoupon(false)} />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-gray-800 text-white px-5 py-4 flex items-center gap-3">
              <button onClick={() => setShowCoupon(false)}><ArrowLeft size={20} /></button>
              <h2 className="font-bold">Apply Coupon</h2>
            </div>

            <div className="p-5">
              {/* Manual coupon input — always visible */}
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden mb-2">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => { setCouponCode(e.target.value.toUpperCase()); setCouponError(""); }}
                  className="flex-1 px-4 py-3 text-sm focus:outline-none"
                  disabled={couponLoading}
                />
                <button
                  onClick={async () => {
                    const code = couponCode.trim();
                    if (!code) { setCouponError("Please enter a coupon code."); return; }
                    const apiBaseUrl = process.env.NEXT_PUBLIC_MCC_API_URL?.replace(/\/$/, "");
                    if (!apiBaseUrl) { setCouponError("MCC API URL is not configured."); return; }
                    setCouponLoading(true);
                    setCouponError("");
                    try {
                      const response = await fetch(`${apiBaseUrl}/coupons/validate`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          code,
                          cart_items: items.map((item) => ({ id: item.id })),
                        }),
                      });
                      const result = await response.json();
                      if (!response.ok || !result.success) throw new Error(result.message || "Invalid coupon.");
                      setAppliedCoupon({
                        code: result.coupon_code || code,
                        discount: Number(result.discount) || 0,
                      });
                      setShowCoupon(false);
                    } catch (error) {
                      setCouponError(error instanceof Error ? error.message : "Coupon could not be applied.");
                    } finally {
                      setCouponLoading(false);
                    }
                  }}
                  className="px-4 py-3 text-primary font-bold text-sm hover:bg-gray-50 disabled:opacity-50"
                  disabled={couponLoading}
                >
                  {couponLoading ? "..." : "APPLY"}
                </button>
              </div>
              {couponError && <p className="text-sm text-red-600 mb-4">{couponError}</p>}
              {!couponError && <div className="mb-4" />}

              {/* Available Coupons from WordPress */}
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-bold text-gray-900 text-sm mb-3">Available Coupons</h3>

                {couponsLoading && (
                  <p className="text-sm text-gray-400 py-4 text-center">Loading coupons…</p>
                )}

                {!couponsLoading && couponsError && (
                  <p className="text-sm text-gray-400 py-2">{couponsError}</p>
                )}

                {!couponsLoading && !couponsError && availableCoupons.length === 0 && (
                  <p className="text-sm text-gray-400 py-2">No active coupons available right now.</p>
                )}

                {!couponsLoading && !couponsError && availableCoupons.length > 0 && (
                  <div className="space-y-3">
                    {availableCoupons.map((coupon) => (
                      <div
                        key={coupon.code}
                        className="border border-gray-200 rounded-xl p-4"
                      >
                        {/* Code + headline */}
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <span className="inline-block border-2 border-dashed border-primary text-primary font-bold text-sm px-3 py-1 rounded mb-1">
                              {coupon.code}
                            </span>
                            <p className="text-sm font-semibold text-gray-900">
                              {formatCouponHeadline(coupon)}
                            </p>
                          </div>
                          <button
                            onClick={async () => {
                              const apiBaseUrl = process.env.NEXT_PUBLIC_MCC_API_URL?.replace(/\/$/, "");
                              if (!apiBaseUrl) { setCouponError("MCC API URL is not configured."); return; }
                              setCouponLoading(true);
                              setCouponError("");
                              try {
                                const response = await fetch(`${apiBaseUrl}/coupons/validate`, {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({
                                    code: coupon.code,
                                    cart_items: items.map((item) => ({ id: item.id })),
                                  }),
                                });
                                const result = await response.json();
                                if (!response.ok || !result.success) throw new Error(result.message || "Coupon could not be applied.");
                                setAppliedCoupon({
                                  code: result.coupon_code || coupon.code,
                                  discount: Number(result.discount) || 0,
                                });
                                setShowCoupon(false);
                              } catch (error) {
                                setCouponError(error instanceof Error ? error.message : "Coupon could not be applied.");
                              } finally {
                                setCouponLoading(false);
                              }
                            }}
                            disabled={couponLoading}
                            className="text-primary font-bold text-sm hover:underline disabled:opacity-50 flex-shrink-0 mt-1"
                          >
                            {couponLoading ? "..." : "APPLY"}
                          </button>
                        </div>

                        {/* Details */}
                        <div className="space-y-0.5">
                          {coupon.max_discount !== null && (
                            <p className="text-xs text-gray-500">
                              Maximum discount ₹{coupon.max_discount.toFixed(0)}
                            </p>
                          )}
                          {coupon.min_order !== null && (
                            <p className="text-xs text-gray-500">
                              Minimum order ₹{coupon.min_order.toFixed(0)}
                            </p>
                          )}
                          {coupon.expiry_date && (
                            <p className="text-xs text-gray-400">
                              Valid till {coupon.expiry_date}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

