"use client";
import { Star, Quote } from "lucide-react";

// Avatar background colours cycle through a fixed palette
const AVATAR_COLORS = [
  "bg-[#0A5BFF]",
  "bg-[#C62828]",
  "bg-[#174A8B]",
  "bg-emerald-600",
  "bg-purple-600",
  "bg-orange-500",
];

export interface TestimonialCardProps {
  name: string;
  rating: number;
  text: string;
  source: string;
  /** index used only for avatar colour cycling */
  index?: number;
}

export default function TestimonialCard({ name, rating, text, source, index = 0 }: TestimonialCardProps) {
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full flex flex-col">
      <Quote className="w-8 h-8 text-primary/20 mb-3" />
      <div className="flex gap-1 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">{text}</p>
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <div
          className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm ${avatarColor}`}
          aria-hidden="true"
        >
          {initial}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{name}</p>
          <p className="text-gray-500 text-xs">{source}</p>
        </div>
      </div>
    </div>
  );
}
