import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef(null);

  const menuItems = [
    { label: "Home", href: "#" },
    { label: "About Us", href: "#" },
    { label: "Our Services", href: "#" },
    { label: "Completed Projects", href: "#" },
    { label: "Contact", href: "#" },
  ];

  // Handle escape key, focus, and scroll lock
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
      setTimeout(() => firstLinkRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav className="w-full sticky top-0 z-50 backdrop-blur-sm bg-white/70 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow">
              <svg width="18" height="18" viewBox="0 0 24 24" className="text-white" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3 12l4-4 4 4 6-6 4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="leading-4">
              <span className="text-lg md:text-xl font-serif text-gray-800">Interior</span>
              <div className="text-xs text-yellow-600 -mt-1">Desk</div>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex gap-6 items-center text-sm font-medium text-gray-700">
              {menuItems.map((m) => (
                <li key={m.label}>
                  <a href={m.href} className="relative px-3 py-2 group text-gray-700 hover:text-yellow-600 focus:text-yellow-600 focus:outline-none transition">
                    <span>{m.label}</span>
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-0 h-[2px] bg-yellow-500 rounded transition-all group-hover:w-full group-focus:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#request-callback" className="inline-flex items-center gap-2 bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-semibold shadow hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
              Request a Quote
            </a>
            <a href="tel:+918095362201" className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition" aria-label="Call us">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-yellow-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.72 11.72 0 0 0 3.68.59 1 1 0 0 1 1 1V21a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.47a1 1 0 0 1 1 1 11.72 11.72 0 0 0 .59 3.68 1 1 0 0 1-.24 1.01l-2.2 2.1Z" />
              </svg>
              +91 8095362201
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button aria-controls="mobile-menu" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="group relative z-50 inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className={`block w-5 h-0.5 bg-current transform transition duration-300 ${open ? "rotate-45 translate-y-1.5" : "-translate-y-1.5"}`}></span>
              <span className={`block w-5 h-0.5 bg-current my-1 transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`}></span>
              <span className={`block w-5 h-0.5 bg-current transform transition duration-300 ${open ? "-rotate-45 -translate-y-1.5" : "translate-y-1.5"}`}></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div id="mobile-menu" role="dialog" aria-modal="true" aria-hidden={!open} className={`fixed inset-0 z-40 pointer-events-none transition-opacity duration-300 ${open ? "pointer-events-auto opacity-100" : "opacity-0"}`}>
        {/* Backdrop */}
        <div className={`absolute inset-0 bg-black/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />

        {/* Slide Panel */}
        <div className={`absolute right-0 top-0 h-full w-full max-w-xs bg-white shadow-xl transform transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="px-6 py-6 flex flex-col h-full">
            <div className="flex items-center justify-between">
              <a href="#" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow">
                  <svg width="18" height="18" viewBox="0 0 24 24" className="text-white" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M3 12l4-4 4 4 6-6 4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="leading-4">
                  <span className="text-lg font-serif text-gray-800">Interior</span>
                  <div className="text-xs text-yellow-600 -mt-1">Desk</div>
                </div>
              </a>

              <button onClick={() => setOpen(false)} aria-label="Close menu" className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Links */}
            <nav className="mt-6 flex-1" aria-label="Mobile main">
              <ul className="flex flex-col gap-2">
                {menuItems.map((m, idx) => (
                  <li key={m.label}>
                    <a ref={idx === 0 ? firstLinkRef : undefined} href={m.href} onClick={() => setOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                      {m.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Mobile Actions */}
            <div className="mt-6 border-t border-gray-100 pt-4 flex flex-col gap-3">
              <a href="#request-callback" onClick={() => setOpen(false)} className="inline-flex items-center justify-center gap-2 bg-yellow-600 text-white px-4 py-3 rounded-md text-sm font-semibold shadow hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition">
                Request a Quote
              </a>
              <a href="tel:+918095362201" className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-yellow-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.72 11.72 0 0 0 3.68.59 1 1 0 0 1 1 1V21a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.47a1 1 0 0 1 1 1 11.72 11.72 0 0 0 .59 3.68 1 1 0 0 1-.24 1.01l-2.2 2.1Z"></path>
                </svg>
                +91 8095362201
              </a>
              <a href="mailto:rohith.magadha@gmail.com" className="text-sm text-gray-700 hover:text-gray-900 transition">
                rohith.magadha@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
