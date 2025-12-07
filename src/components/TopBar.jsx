export default function TopBar() {
  return (
    <div className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-2">
          {/* Left: Logo (visible on all screens) */}
          <a href="#" aria-label="Magadha Interiors Home">
            <img src="/favicon.jpg" alt="Magadha Interiors Logo" className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg shadow-md object-cover" />
          </a>
          
          <div className="hidden md:flex flex-1 overflow-hidden">
            <div className="animate-marquee whitespace-nowrap">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-yellow-50 font-medium text-yellow-700 shadow-sm">
                Get a <span className="font-bold text-green-700">free consultation</span> — call or message us today!
              </span>
            </div>
          </div>

          {/* Desktop email + number */}
          <div className="hidden sm:flex items-center gap-4">
            <a href="mailto:rohith.magadha@gmail.com" className="hidden lg:inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 font-semibold">
              <span className="font-medium text-gray-800">rohith.magadha@gmail.com</span>
            </a>

            <a href="tel:+918095362201" className="hidden lg:inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 font-semibold">
              <span className="font-medium text-gray-800">+91 8095362201</span>
            </a>
          </div>

          {/* Right: Buttons (Shown on all screens) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quote button always visible */}
            <a href="mailto:rohith.magadha@gmail.com?subject=Request%20for%20Quote" className="inline-flex items-center gap-2 bg-yellow-600 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold shadow-md hover:bg-yellow-700 transition">
              <span className="hidden sm:inline">Request Quote</span>
              <span className="sm:hidden">Quote</span>
            </a>

            {/* Call Button (Mobile only) */}
            <a href="tel:+918095362201" className="inline-flex sm:hidden items-center gap-2 bg-green-600 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-md hover:bg-green-700 transition">
              Call
            </a>

            {/* WhatsApp Chat (All screens) */}
            <a href="https://wa.me/918095362201" target="_blank" className="inline-flex items-center gap-2 bg-green-500 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold shadow-md hover:bg-green-600 transition">
              Chat
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
