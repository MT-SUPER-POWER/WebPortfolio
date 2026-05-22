import { NAV_LINKS } from "@/constants/nav";

export function Footer() {
  return (
    <footer className="bg-[#0a0807] py-12 border-t border-white/5 relative z-10 snap-start">
      <div className="container mx-auto px-10 flex flex-col md:flex-row justify-between items-center text-xs font-medium text-white/40">
        <div className="mb-8 md:mb-0 cursor-pointer group">
          <span className="font-serif text-lg text-white/80 italic font-bold tracking-[0.06em]">
            Aegean{" "}
            <span className="not-italic font-extrabold text-white/60">
              Editions
            </span>
          </span>
          <span className="ml-2 text-white/25 text-[10px] font-sans tracking-[0.25em] uppercase">
            Summer &apos;26
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-6 mb-8 md:mb-0 tracking-widest uppercase text-[10px]">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              className="hover:text-white transition-colors duration-300"
            >
              {link}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-8">
          <span className="cursor-pointer hover:text-white transition-colors duration-300 font-semibold tracking-wide">
            shopify.com
          </span>
          <button
            type="button"
            className="bg-white/10 border border-white/10 text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-white hover:text-black transition-all duration-300 tracking-widest uppercase"
          >
            Start for free
          </button>
        </div>
      </div>
    </footer>
  );
}
