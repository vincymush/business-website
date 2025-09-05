export default function Contact() {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-blue-50 to-indigo-50">
      {/* Section Title */}
      <div className="max-w-4xl mx-auto mb-12 text-center">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-4">
          Contact Us
        </h2>
        <p className="text-gray-600 text-lg sm:text-xl">
          Have questions or want to work with us? Fill out the form below and we’ll get back to you quickly.
        </p>
      </div>

      {/* Contact Form */}
      <form className="space-y-6 max-w-lg mx-auto bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        ></textarea>
        <button className="w-full px-6 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
