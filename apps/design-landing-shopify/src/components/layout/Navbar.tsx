import { ChevronDown, Search } from "lucide-react";

interface NavbarProps {
  isScrolled: boolean;
}

export function Navbar({ isScrolled }: NavbarProps) {
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? "py-4" : "py-8"} px-10 flex justify-between items-center`}
    >
      <div className="flex items-center space-x-12">
        <div className="cursor-pointer group">
          <span className="font-serif text-xl tracking-[0.06em] text-[#f4f0e8] italic font-bold">
            Aegean <span className="not-italic font-extrabold">Editions</span>
          </span>
          <span className="text-amber-200/40 text-[11px] font-light ml-2 font-sans tracking-[0.25em] uppercase">
            Summer &apos;26
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-xs tracking-[0.15em] uppercase font-semibold">
          <button
            type="button"
            className="flex items-center text-amber-50/60 hover:text-white transition-colors"
          >
            Editions <ChevronDown size={12} className="ml-1 opacity-50" />
          </button>
          <button
            type="button"
            className="flex items-center text-amber-50/40 hover:text-white transition-colors"
          >
            Search <Search size={12} className="ml-1.5 opacity-40" />
          </button>
        </div>
      </div>
      <div className="flex items-center space-x-8">
        <span className="hidden md:inline-block tracking-[0.1em] text-xs uppercase text-amber-50/60 hover:text-white cursor-pointer transition-colors">
          aegeanpicks.com
        </span>
        <button
          type="button"
          className="bg-[#f4f0e8] text-black tracking-[0.15em] uppercase text-xs font-bold px-6 py-3 rounded-full hover:bg-amber-100 transition-all duration-300 hover:scale-105 shadow-md"
        >
          Start the edit
        </button>
      </div>
    </nav>
  );
}
