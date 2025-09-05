import inspiration from "../assets/inspiration-logo.png";

export default function Home() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-indigo-700 text-white pt-28">
      <div className="container mx-auto px-6 py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        {/* Text Content */}
        <div className="flex-1 text-center md:text-left animate-fadeInUp">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Grow Your Business With Us
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-xl mb-8">
            We provide top-notch web development, digital marketing, and IT solutions
            that help businesses thrive in the modern world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center md:justify-start">
            <button className="w-full sm:w-auto px-8 py-3 bg-white text-blue-700 rounded-lg font-semibold shadow hover:bg-gray-100 transition">
              Get Started
            </button>
            <button className="w-full sm:w-auto px-8 py-3 bg-yellow-400 text-gray-900 rounded-lg font-semibold shadow hover:bg-yellow-300 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Image Content */}
        <div className="flex-1 flex justify-center md:justify-end animate-fadeInRight">
          <img 
            src={inspiration} 
            alt="Hero Illustration" 
            className="w-full max-w-md md:max-w-lg rounded-lg shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}
