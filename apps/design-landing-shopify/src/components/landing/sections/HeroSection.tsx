import { ArrowRight } from "lucide-react";
import { imgS1Bg, imgS1Left, imgS1Right } from "@/constants/assets";

export function HeroSection() {
  return (
    <section
      id="section-hero"
      className="relative w-full h-svh overflow-hidden flex items-center reveal-section snap-start snap-always bg-[#0d0f0d]"
    >
      <div className="absolute inset-0">
        <img
          src={imgS1Bg}
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: "center center" }}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#090807]/90 via-[#090807]/30 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black/50 to-transparent pointer-events-none z-0" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-0" />

      <div className="absolute top-1/2 left-1/2 z-10 aspect-[1625/936] w-full min-w-[1080px] max-w-[1920px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="absolute left-[18.6%] top-[12%] w-[34.1%] reveal-item reveal-left delay-400">
          <img
            src={imgS1Left}
            alt=""
            className="w-full object-contain brightness-[1.16] contrast-[1.04] drop-shadow-[0_28px_42px_rgba(0,0,0,0.35)] animate-float-rotate-left"
          />
        </div>
        <div className="absolute left-[51.7%] top-[30%] w-[46.4%] reveal-item reveal-right delay-600">
          <img
            src={imgS1Right}
            alt=""
            className="w-full object-contain brightness-[1.13] contrast-[1.05] drop-shadow-[0_32px_52px_rgba(0,0,0,0.42)] animate-float-rotate-right"
          />
        </div>
        <div className="absolute left-[45%] top-[13%] h-[42%] w-[36%] rounded-full bg-white/12 blur-3xl mix-blend-screen reveal-item reveal-scale delay-700" />
        <div className="absolute left-[86%] top-[39%] h-[18%] w-[13%] rounded-full bg-[#ff2f7a]/20 blur-2xl mix-blend-screen reveal-item reveal-scale delay-700" />
      </div>

      <div className="absolute inset-0 z-20 pointer-events-none container mx-auto px-8 md:px-16 flex items-center">
        <div className="pointer-events-auto reveal-item reveal-up delay-200 max-w-[34rem] ml-0 md:ml-2">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-sans text-[9px] font-bold tracking-[0.35em] uppercase text-amber-500/50">
              Summer 2026
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent" />
          </div>
          <h1
            className="font-serif text-[clamp(4.5rem,7vw,8rem)] leading-[0.82] text-[#fff8ea] drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)] select-none"
            style={{ letterSpacing: "-0.04em" }}
          >
            <span className="italic font-light">The</span>
            <br />
            Hellenic
            <br />
            <span className="italic font-light">Edit</span>
          </h1>
          <div className="flex items-center gap-4 mt-10 mb-5">
            <span className="w-10 h-px bg-amber-400/40" />
            <span className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase text-amber-200/60">
              Edition N掳1
            </span>
          </div>
          <p className="max-w-[20rem] text-sm md:text-base font-light leading-relaxed text-[#f4e8d3]/70 tracking-wide">
            Timeless taste meets modern discovery.
          </p>
          <div className="mt-10">
            <button
              type="button"
              className="group flex items-center gap-3.5 rounded-full border border-white/20 bg-black/15 py-2.5 pl-2.5 pr-7 text-xs font-semibold text-white/90 shadow-[0_15px_40px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-500 hover:border-white/40 hover:bg-white/10 hover:text-white hover:scale-105 active:scale-95"
            >
              <span className="flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-transform duration-500 group-hover:scale-110">
                <ArrowRight size={14} />
              </span>
              <span className="tracking-[0.18em] uppercase text-[10px]">
                Explore the Edit
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.25em] font-bold uppercase text-white/40 reveal-item reveal-up delay-500 z-30 pointer-events-none">
        <span className="font-sans">Scroll to explore</span>
        <ArrowRight size={12} className="animate-bounce-slow" />
      </div>
    </section>
  );
}
