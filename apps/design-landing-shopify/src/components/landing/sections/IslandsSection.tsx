import { imgS4Bg } from "@/constants/assets";
import { ISLANDS } from "@/constants/islands";

export function IslandsSection() {
  return (
    <section
      id="section-islands"
      className="relative w-full h-svh overflow-hidden reveal-section snap-start snap-always bg-[#110e0c]"
    >
      <div className="absolute inset-0 reveal-item reveal-scale-up">
        <img
          src={imgS4Bg}
          alt=""
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#110e0c] via-transparent to-[#110e0c] pointer-events-none z-0" />
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(251,191,36,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[1000px] max-w-[1920px] pointer-events-none z-10"
        style={{ aspectRatio: "1625/907" }}
      >
        {ISLANDS.map((pos, i) => (
          <div
            key={`island-${pos.title}`}
            className="absolute overflow-hidden hidden md:block reveal-item reveal-up"
            style={{
              left: pos.left,
              top: pos.top,
              width: pos.w,
              height: pos.h,
              transitionDelay: `${300 + i * 150}ms`,
            }}
          >
            <img
              src={pos.img}
              alt=""
              className="w-full h-full object-contain opacity-80 mix-blend-luminosity animate-island-float"
              style={{
                animationDuration: `${4.5 + i * 0.8}s`,
                animationDelay: `${i * 0.45}s`,
              }}
            />
          </div>
        ))}
        {ISLANDS.map((pos, i) => (
          <div
            key={`cap-${pos.title}`}
            className="absolute hidden md:block reveal-item reveal-up pointer-events-auto group cursor-pointer pr-4"
            style={{
              left: pos.left,
              top: "79%",
              width: pos.w,
              transitionDelay: `${750 + i * 150}ms`,
            }}
          >
            <div className="flex items-center gap-3 mb-2.5">
              <span className="font-sans text-[10px] font-bold tracking-[0.3em] text-amber-400/70">
                0{i + 1}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-amber-500/25 to-transparent" />
            </div>
            <h3 className="font-serif text-base lg:text-lg text-[#f4f0e8] group-hover:text-amber-200 transition-colors duration-300 leading-snug mb-1.5">
              {pos.title}
            </h3>
            <p className="text-[11px] lg:text-xs text-amber-50/45 font-light leading-relaxed">
              {pos.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="hidden md:block absolute inset-x-0 top-0 z-20 container mx-auto px-10 pt-28 pointer-events-none">
        <div className="pointer-events-auto reveal-item reveal-down delay-200 max-w-3xl">
          <div className="flex items-center gap-5 mb-5">
            <span className="font-sans text-[60px] lg:text-[72px] font-light leading-none text-white/5 select-none">
              04
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent mt-3" />
          </div>
          <div className="flex items-center gap-4 mb-5">
            <span className="w-6 h-px bg-amber-500/40" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-amber-400/60 uppercase">
              Everything in one place
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-[1.1] drop-shadow-xl">
            Create. Collaborate.
            <br />
            <span className="italic font-light">Scale without limits.</span>
          </h2>
        </div>
      </div>

      <div className="md:hidden absolute inset-0 container mx-auto px-8 z-20 flex flex-col justify-center gap-10 pointer-events-auto">
        <div className="reveal-item reveal-down delay-200">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-px bg-amber-500/40" />
            <span className="text-[10px] font-bold tracking-[0.3em] text-amber-400/60 uppercase">
              04 路 Everything in one place
            </span>
          </div>
          <h2 className="text-4xl font-serif text-white leading-[1.05] drop-shadow-xl">
            Create. Collaborate.
            <br />
            <span className="italic font-light">Scale without limits.</span>
          </h2>
        </div>
        <div className="flex flex-col gap-6">
          {ISLANDS.map((pos, i) => (
            <div
              key={pos.title}
              className="reveal-item reveal-up flex gap-5 items-start"
              style={{ transitionDelay: `${400 + i * 150}ms` }}
            >
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-amber-400/70 mt-1.5 shrink-0">
                0{i + 1}
              </span>
              <div className="flex-1">
                <h3 className="font-serif text-lg text-[#f4f0e8] leading-tight mb-1">
                  {pos.title}
                </h3>
                <p className="text-xs text-amber-50/50 font-light leading-relaxed">
                  {pos.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
