const services = [
  {
    title: "Modular Kitchen",
    image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Wardrobes",
    image: "https://images.unsplash.com/photo-1672137233327-37b0c1049e77?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "TV Unit",
    image: "https://plus.unsplash.com/premium_photo-1682274001252-cd39d7158ae3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VFYlMjBVbml0JTIwaW4lMjBhbHVtaW5pbSUyMGludGVyaW9yfGVufDB8fDB8fHww",
  },
  {
    title: "Crockery Units",
    image: "https://media.istockphoto.com/id/2148976785/photo/neat-sideboard-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=HWlTnEpi3mdKRD02pYhBiqUWVAzI_jnoLTxjFKYFCJA=",
  },
];

export default function ServicesGrid() {
  return (
    <div className="py-12 bg-gray-50">
      <h2 className="text-center text-2xl font-bold mb-10">OUR SERVICES</h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        {services.map((s) => (
          <div key={s.title} className="bg-white shadow hover:shadow-lg transition p-2 rounded">
            <img src={s.image} className="w-full h-48 object-cover rounded" />
            <h3 className="text-center mt-3 font-semibold">{s.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
