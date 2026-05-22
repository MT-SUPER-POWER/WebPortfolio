"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { videoS3Film } from "@/constants/assets";

export function ArchwaySection() {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section
      id="section-archway"
      className="relative w-full h-svh overflow-hidden flex items-center reveal-section snap-start snap-always bg-[#0a0807] border-y border-white/5"
    >
      <div className="absolute inset-0 reveal-item reveal-scale-up">
        <video
          ref={videoRef}
          muted
          playsInline
          onEnded={() => setVideoPlaying(false)}
          className={`w-full h-full object-cover transition-all duration-1000 ${videoPlaying ? "opacity-90 mix-blend-lighten" : "opacity-70 mix-blend-normal grayscale-[10%]"}`}
        >
          <source src={videoS3Film} type="video/mp4" />
        </video>
      </div>
      {!videoPlaying && (
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807]/85 via-transparent to-[#0a0807]/30 z-[1]" />
      )}

      <div className="absolute inset-0 container mx-auto px-10 flex items-center pointer-events-none z-20">
        <div className="pointer-events-auto reveal-item reveal-right delay-200 max-w-lg">
          <div className="flex items-center gap-4 mb-16">
            <span className="font-sans text-[140px] font-light leading-none text-white/[0.04] select-none -ml-3">
              03
            </span>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-6 h-px bg-amber-500/40" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-amber-400/60 uppercase">
              Stories
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-serif mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-[#d4cfc5] leading-[1.05]">
            Commerce
            <br />
            <span className="italic font-light">as art.</span>
          </h2>
          <p className="text-base md:text-lg text-amber-50/40 mb-12 font-light max-w-sm tracking-wide leading-relaxed">
            Watch how brands are turning
            <br />
            ideas into impact.
          </p>
          {!videoPlaying ? (
            <button
              type="button"
              onClick={() => {
                const v = videoRef.current;
                if (v) {
                  v.play();
                  setVideoPlaying(true);
                }
              }}
              className="flex items-center space-x-4 group"
            >
              <span className="border border-white/20 rounded-full p-4 group-hover:bg-white group-hover:text-black group-hover:scale-110 transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0)] group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                <Play size={16} fill="currentColor" className="ml-0.5" />
              </span>
              <span className="text-sm font-medium tracking-widest uppercase text-white/80 group-hover:text-white transition-colors">
                Watch the film
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                const v = videoRef.current;
                if (v) {
                  v.pause();
                  setVideoPlaying(false);
                }
              }}
              className="flex items-center space-x-4 group"
            >
              <span className="border border-white/30 rounded-full p-4 group-hover:bg-white/10 group-hover:border-white/50 transition-all duration-500">
                <span className="block w-3.5 h-3.5 bg-white/70 rounded-sm group-hover:bg-white transition-colors" />
              </span>
              <span className="text-sm font-medium tracking-widest uppercase text-white/60 group-hover:text-white/90 transition-colors">
                Pause the film
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
