import React from "react";

const categories = [
  {
    name: "Modular Kitchen",
    img: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TW9kdWxhciUyMEtpdGNoZW58ZW58MHx8MHx8fDA%3D",
    isInstagram: false,
  },
  {
    name: "Prayer Unit / Pooja Room",
    img: "https://plus.unsplash.com/premium_photo-1676179693373-c9577983ea27?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UHJheWVyJTIwVW5pdCUyMGluJTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D",
    isInstagram: false,
  },
  {
    name: "Wardrobes",
    img: "https://images.unsplash.com/photo-1643949914877-b20f30792c1e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    isInstagram: false,
  },
  {
    name: "Entertainment Units / TV Unit",
    img: "https://images.unsplash.com/photo-1760155089939-1c9d2a45c0e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fFRWJTIwVW5pdHxlbnwwfHwwfHx8MA%3D%3D",
    isInstagram: false,
  },
  {
    name: "Crockery Units",
    img: "https://media.istockphoto.com/id/1468214728/photo/neat-sideboard-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=xcprvHvQ7KeV2QU0TNAMlFwtWTOo_Vt3SqAwwy4AHRQ=",
    isInstagram: true,
  },
  {
    name: "Study Tables",
    img: "https://images.unsplash.com/photo-1737233347389-24bc3f3fe3a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8U3R1ZHklMjBUYWJsZXMlMjBpbnRlcmlvcnMlMjBkZXNpZ258ZW58MHx8MHx8fDA%3D",
    isInstagram: false,
  },
  {
    name: "False Ceiling",
    img: "https://images.unsplash.com/photo-1679121877287-0dbb1d68f44c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8RmFsc2UlMjBDZWlsaW5nJTIwaW4lMjBhbHVtaW5pbSUyMGludGVyaW9yfGVufDB8fDB8fHww",
    isInstagram: false,
  },
  {
    name: "Shoe Racks / Foyers",
    img: "https://plus.unsplash.com/premium_photo-1676823570632-adabc1c636ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U2hvZSUyMFJhY2tzJTIwJTJGJTIwRm95ZXJzJTIwaW4lMjBhbHVtaW5pbSUyMGludGVyaW9yfGVufDB8fDB8fHww",
    isInstagram: false,
  },
];

export default function CategoryGallery() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Our Services</h2>
          <p className="text-gray-600">Custom interior solutions for every room</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="group cursor-pointer bg-white rounded-lg shadow hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Image or Instagram Embed container */}
              <div className="relative h-56 overflow-hidden bg-gray-200">
                {cat.isInstagram ? (
                  // Instagram iframe embed
                  <iframe
                    src={cat.img}
                    width="100%"
                    height="224"
                    frameBorder="0"
                    scrolling="no"
                    // allowTransparency="true"
                    // allow="encrypted-media"
                    className="w-full h-full"
                    // title={cat.name}
                  />
                ) : (
                  // Regular image
                  <>
                    <img
                      src={cat?.img}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-yellow-700">
                        View More
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Text */}
              <p className="text-center text-base font-semibold text-gray-800 py-4 px-2 line-clamp-2">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}