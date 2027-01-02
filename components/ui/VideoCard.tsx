"use client";
import { useState } from "react";
import { Play } from "lucide-react";

interface VideoCardProps {
  id: string;
  title: string;
}

export default function VideoCard({ id, title }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <div>
      <div className="relative rounded-2xl overflow-hidden aspect-video bg-gray-900">
        {playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 w-full h-full">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <span className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-primary fill-primary ml-1" />
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 text-sm font-medium text-gray-800 line-clamp-2">{title}</p>
    </div>
  );
}
