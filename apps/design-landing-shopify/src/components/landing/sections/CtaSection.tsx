import { ArrowRight } from "lucide-react";
import { imgS5Bg, imgS5Main } from "@/constants/assets";
import { getParallax } from "@/lib/parallax";

export function CtaSection() {
  return (
    <section
      id="section-cta"
      className="relative w-full h-svh overflow-hidden flex items-end reveal-section snap-start snap-always bg-[#0a0807]"
    >
      <div className="absolute inset-0 reveal-item reveal-scale-up">
        <img
          src={imgS5Bg}
          alt=""
          className="w-full h-full object-cover opacity-90"
          style={{
            ...getParallax(14, 10, 1.05),
            objectPosition: "center bottom",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807] via-[#0a0807]/60 to-transparent pointer-events-none z-0" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[1000px] max-w-[1920px] h-full pointer-events-none z-10"
        style={{ aspectRatio: "1625/907" }}
      >
        <div className="absolute w-[60.6%] top-[42.7%] left-[21.5%]">
          <div className="absolute top-1/2 left-1/2 w-[120%] h-[120%] rounded-full bg-[radial-gradient(ellipse,_rgba(251,191,36,0.25)_0%,_transparent_70%)] blur-xl mix-blend-screen animate-emerge-glow pointer-events-none" />
          <img
            src={imgS5Main}
            alt=""
            className="w-full object-contain drop-shadow-[0_-20px_50px_rgba(0,0,0,0.5)] animate-emerge-divine"
            style={getParallax(-16, -26)}
          />
        </div>
      </div>

      <div className="absolute inset-0 container mx-auto px-10 flex flex-col justify-end pb-24 md:pb-32 z-20 pointer-events-none">
        <div className="pointer-events-auto reveal-item reveal-up delay-200">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-8 h-px bg-amber-400/30" />
            <span className="font-sans text-[10px] font-bold tracking-[0.3em] uppercase text-amber-300/50">
              Get started
            </span>
          </div>
          <h2 className="text-6xl md:text-[100px] font-serif leading-[0.9] mb-12 text-transparent bg-clip-text bg-gradient-to-t from-[#d4cfc5] to-white max-w-4xl drop-shadow-2xl">
            The future
            <br />
            is yours
            <br />
            <span className="italic font-light">to shape.</span>
          </h2>
          <button
            type="button"
            className="flex items-center space-x-4 border border-white/30 rounded-full pl-2 pr-8 py-2.5 hover:bg-white hover:text-black transition-all duration-500 group w-fit shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.3)]"
          >
            <span className="bg-white/20 text-white rounded-full p-3 group-hover:bg-black group-hover:text-white transition-all duration-500">
              <ArrowRight size={18} />
            </span>
            <span className="text-sm font-bold tracking-widest uppercase">
              Start for free
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
