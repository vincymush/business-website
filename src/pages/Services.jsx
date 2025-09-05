export default function Services() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-indigo-50 to-blue-50 text-center">
      {/* Section Title */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">
          Our Services
        </h2>
        <p className="text-gray-600 text-lg sm:text-xl">
          We provide a range of professional services to help your business grow online and offline.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {/* Web Development */}
        <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">🌐 Web Development</h3>
          <p className="text-gray-600">
            Modern and responsive websites tailored to your business needs.
          </p>
        </div>

        {/* Digital Marketing */}
        <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">📢 Digital Marketing</h3>
          <p className="text-gray-600">
            Strategies to boost your online presence and engage your customers.
          </p>
        </div>

        {/* IT Consulting */}
        <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">💻 IT Consulting</h3>
          <p className="text-gray-600">
            Expert advice to optimize your IT infrastructure and operations.
          </p>
        </div>
      </div>
    </section>
  );
}
