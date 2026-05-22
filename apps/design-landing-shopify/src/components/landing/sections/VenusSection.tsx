import {
  ArrowRight,
  BarChart2,
  CheckCircle2,
  CreditCard,
  ShoppingCart,
} from "lucide-react";
import { imgS2Angel, imgS2Bg, imgS2Venus, imgS3Bg } from "@/constants/assets";
import { get3DCardStyle, getParallax } from "@/lib/parallax";

export function VenusSection() {
  return (
    <section
      id="section-venus"
      className="relative w-full h-svh overflow-hidden flex items-center reveal-section snap-start snap-always bg-[#110e0c]"
    >
      <div className="absolute inset-0 reveal-item reveal-scale-up">
        <img
          src={imgS2Bg}
          alt=""
          className="w-full h-full object-cover opacity-80"
          style={getParallax(12, 12, 1.05)}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#110e0c]/90 via-[#110e0c]/50 to-transparent pointer-events-none z-0" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[1000px] max-w-[1920px] pointer-events-none z-10"
        style={{ aspectRatio: "1625/907" }}
      >
        <div className="absolute w-[51.8%] top-[28.9%] left-[31.5%] reveal-item reveal-up delay-300">
          <img
            src={imgS2Venus}
            alt=""
            className="w-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={getParallax(-30, -20)}
          />
        </div>
        <div className="absolute w-[24.5%] top-[13.3%] left-[75.5%] reveal-item reveal-right delay-500">
          <img
            src={imgS2Angel}
            alt=""
            className="w-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
            style={getParallax(-45, -30)}
          />
        </div>

        <div className="absolute top-[50%] left-[68%] w-[850px] h-[850px] -translate-x-1/2 -translate-y-1/2 pointer-events-none reveal-item reveal-scale delay-700 z-0 hidden md:block">
          <div
            className="absolute inset-0"
            style={{
              transform: "rotateX(68deg) rotateY(-18deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="w-full h-full rounded-full border-[1.5px] border-amber-400/20 animate-orbit-cw relative shadow-[0_0_20px_rgba(251,191,36,0.05)]">
              <div className="absolute top-[12%] right-[12%] w-2 h-2 bg-amber-400 rounded-full shadow-[0_0_12px_rgba(251,191,36,1)]" />
            </div>
          </div>
          <div
            className="absolute inset-[12%]"
            style={{
              transform: "rotateX(72deg) rotateY(15deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <div className="w-full h-full rounded-full border-[1px] border-white/10 animate-orbit-ccw relative">
              <div className="absolute bottom-[25%] left-[8%] w-1.5 h-1.5 bg-amber-100 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              <div className="absolute top-[40%] right-[5%] w-1 h-1 bg-amber-300/40 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 container mx-auto px-10 flex flex-col md:flex-row items-center z-20 pointer-events-none">
        <div className="w-full md:w-5/12 pr-0 relative pointer-events-auto reveal-item reveal-left delay-200">
          <div className="flex items-center gap-5 mb-10">
            <span className="font-sans text-[80px] font-light leading-none text-white/5 select-none">
              02
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent mt-4" />
          </div>
          <h2 className="text-5xl md:text-[80px] font-serif leading-[1.05] mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-amber-100/70">
            Built for
            <br />
            <span className="italic font-light">a new era</span>
            <br />
            of creators.
          </h2>
          <p className="text-base md:text-lg text-amber-100/50 mb-12 max-w-md font-light leading-relaxed tracking-wide">
            Design, build, and grow your business with the most versatile
            commerce platform in the world.
          </p>
          <button
            type="button"
            className="flex items-center space-x-4 border border-white/10 rounded-full pl-2 pr-8 py-2 hover:bg-white/5 transition-all duration-500 group backdrop-blur-md"
          >
            <span className="bg-white/10 text-white rounded-full p-3 group-hover:bg-white group-hover:text-black transition-all duration-500">
              <ArrowRight size={18} />
            </span>
            <span className="text-sm font-medium tracking-wide">
              See what&apos;s possible
            </span>
          </button>
        </div>

        <div className="w-full md:w-7/12 relative self-stretch perspective-[800px] [transform-style:preserve-3d] hidden md:block pointer-events-auto">
          <div className="absolute top-[18%] right-[15%] w-52 z-20 reveal-item reveal-scale delay-700">
            <div
              className="glass-panel p-5 rounded-3xl"
              style={get3DCardStyle(-25, -35, -8, 10, 24, 18, 22)}
            >
              <div className="flex justify-between items-center mb-5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200/20 to-transparent border border-white/10 flex items-center justify-center shadow-inner">
                  <BarChart2 size={18} className="text-amber-100" />
                </div>
                <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md border border-amber-400/20 shadow-[0_0_10px_rgba(251,191,36,0.2)]">
                  +14%
                </span>
              </div>
              <div className="h-20 w-full bg-gradient-to-t from-amber-100/10 to-transparent rounded-xl relative overflow-hidden border border-white/5">
                <svg
                  className="absolute bottom-0 w-full drop-shadow-[0_-5px_10px_rgba(252,211,77,0.3)]"
                  viewBox="0 0 100 30"
                  preserveAspectRatio="none"
                  aria-labelledby="revenue-chart-title"
                >
                  <title id="revenue-chart-title">Revenue trend</title>
                  <path
                    d="M0 30 L10 15 L30 22 L50 8 L70 12 L100 2 L100 30 Z"
                    fill="rgba(252,211,77,0.25)"
                  />
                  <path
                    d="M0 30 L10 15 L30 22 L50 8 L70 12 L100 2"
                    fill="none"
                    stroke="rgba(252,211,77,0.8)"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[45%] -left-[8%] w-64 z-30 reveal-item reveal-scale delay-900">
            <div
              className="glass-panel p-4 rounded-3xl"
              style={get3DCardStyle(45, 45, 7, -12, -28, -25, -28)}
            >
              <div className="h-40 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden shadow-inner">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                  style={{ backgroundImage: `url("${imgS3Bg}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>
              <div className="flex justify-between items-center px-2 pb-1">
                <span className="font-serif text-xl tracking-tight drop-shadow-md">
                  $145.00
                </span>
                <button
                  type="button"
                  className="bg-white text-black text-xs font-bold px-5 py-2 rounded-full hover:bg-amber-100 hover:scale-105 transition-all shadow-[0_5px_15px_rgba(255,255,255,0.2)]"
                >
                  Buy
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[10%] right-[10%] w-72 z-10 reveal-item reveal-scale delay-1100">
            <div
              className="glass-panel p-6 rounded-3xl"
              style={get3DCardStyle(-60, -60, -5, 15, 20, 30, -32)}
            >
              <div className="flex justify-between items-center mb-8">
                <CreditCard
                  size={28}
                  className="text-white/40 drop-shadow-lg"
                />
                <span className="italic font-serif font-black text-2xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
                  VISA
                </span>
              </div>
              <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-2xl border border-white/5 backdrop-blur-sm">
                <CheckCircle2
                  size={20}
                  className="text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]"
                />
                <span className="text-sm font-medium text-white/90 tracking-wide">
                  Payment approved
                </span>
              </div>
            </div>
          </div>

          <div className="absolute top-[45%] right-0 w-16 h-16 glass-panel rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.1)] reveal-item reveal-right delay-1200">
            <div className="animate-float-2" style={getParallax(-15, -15)}>
              <ShoppingCart size={22} className="text-amber-100" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
