import { SIDEBAR_ITEMS } from "@/constants/nav";

interface SectionSidebarProps {
  activeSection: string;
}

export function SectionSidebar({ activeSection }: SectionSidebarProps) {
  return (
    <nav className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-end gap-5">
      {SIDEBAR_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() =>
              document
                .getElementById(item.id)
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group flex items-center gap-3 transition-all duration-500"
          >
            <span
              className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ${isActive ? "text-amber-200 opacity-100" : "text-white/30 opacity-0 group-hover:opacity-100"}`}
            >
              {item.label}
            </span>
            <span
              className={`block w-2 h-2 rounded-full transition-all duration-500 ${isActive ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.6)] scale-125" : "bg-white/20 group-hover:bg-white/50"}`}
            />
          </button>
        );
      })}
    </nav>
  );
}
