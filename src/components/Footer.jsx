import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left Side */}
        <div className="text-center md:text-left">
          <p className="font-semibold">&copy; {new Date().getFullYear()} My Business. All rights reserved.</p>
          <p className="text-sm mt-1">Built with React & TailwindCSS</p>
        </div>

        {/* Social Icons */}
        <div className="flex space-x-6 text-xl">
          <a href="#" className="hover:text-gray-300 transition"><FaFacebook /></a>
          <a href="#" className="hover:text-gray-300 transition"><FaTwitter /></a>
          <a href="#" className="hover:text-gray-300 transition"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
