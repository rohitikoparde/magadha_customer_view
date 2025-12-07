export default function IntroSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header with badges */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold ring-1 ring-yellow-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l.329 1.011a1 1 0 00.95.69h1.093c.969 0 1.371 1.24.588 1.81l-.884.64a1 1 0 00-.364 1.118l.33 1.01c.3.922-.755 1.688-1.54 1.118l-.884-.64a1 1 0 00-1.175 0l-.884.64c-.784.57-1.84-.196-1.54-1.118l.33-1.01a1 1 0 00-.364-1.118l-.884-.64C3.636 6.879 4.039 5.64 5.008 5.64h1.093a1 1 0 00.95-.69l.329-1.01z" />
              </svg>
              Vijayapurs's First Aluminium Interior Experts
            </span>
            <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold ring-1 ring-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Interior Design Studio
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gray-900">Magadha</span>
            <span className="text-yellow-600 ml-2">Interiors & BuildCon</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-600 font-semibold mb-2">
            BEST & BUDGET INTERIOR DESIGNERS
          </p>

          {/* Subtitle */}
          <p className="text-lg text-gray-500">Interior and Build Construction Solutions</p>
        </div>

        {/* Description */}
        <div className="bg-gray-50 rounded-lg p-6 md:p-8 border border-gray-200">
          <p className="text-gray-700 leading-relaxed text-lg mb-4">
            At <strong>Magadha Interiors and BuildCon</strong>, we strive to deliver reliable interior design services with professional project execution. As Vijayapurs's first and most trusted aluminium interior experts, we combine innovation, quality craftsmanship, and budget-friendly solutions to transform your spaces.
          </p>

          <p className="text-gray-700 leading-relaxed text-lg">
            Our team of experienced designers specializes in modular kitchens, wardrobes, entertainment units, false ceilings, and complete home interiors. We believe that great design should be accessible to everyone, which is why we focus on delivering premium quality at competitive prices.
          </p>
        </div>

        {/* Stats / Quick info */}
        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 mb-2">500+</div>
            <p className="text-gray-600 font-medium">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 mb-2">8+</div>
            <p className="text-gray-600 font-medium">Years Experience</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-yellow-600 mb-2">100%</div>
            <p className="text-gray-600 font-medium">Customer Satisfaction</p>
          </div>
        </div> */}
      </div>
    </section>
  );
}