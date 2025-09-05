export default function About() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-blue-50 to-indigo-50 text-center">
      {/* Section Title */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">
          About Us
        </h2>
        <p className="text-gray-700 text-lg sm:text-xl">
          Our company is passionate about helping businesses achieve success. 
          With years of experience in web development, marketing, and IT solutions, 
          we are committed to delivering high-quality services that make a difference.
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {/* Mission */}
        <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">Our Mission</h3>
          <p className="text-gray-600">
            Empowering businesses with innovative and scalable digital solutions.
          </p>
        </div>

        {/* Vision */}
        <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">Our Vision</h3>
          <p className="text-gray-600">
            To be a trusted partner for businesses in the digital era.
          </p>
        </div>

        {/* Values */}
        <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:scale-105 transition duration-300">
          <h3 className="text-2xl font-semibold mb-4 text-blue-700">Our Values</h3>
          <p className="text-gray-600">
            Innovation, integrity, and customer satisfaction above all else.
          </p>
        </div>
      </div>
    </section>
  );
}
