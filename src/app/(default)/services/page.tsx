const services = ["Frontend Architecture", "Next.js Optimization", "Tailwind Rapid Prototyping"];

export default function ServicesPage() {
  return (
    <div className="py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Our Core Services</h1>
      <p className="text-gray-600 mb-8">What we specialize in delivering.</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {services.map((service, index) => (
          <div key={index} className="p-6 bg-white border border-gray-100 rounded-xl shadow-sm">
            <div className="w-8 h-8 bg-blue-50 text-blue-600 flex items-center justify-center font-bold rounded-lg mb-4">
              0{index + 1}
            </div>
            <h3 className="font-semibold text-gray-800 text-lg">{service}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
