import { FaFacebook, FaGithub, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-20 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <h2 className="text-white text-xl font-black tracking-tight">
              DRIVE<span className="text-blue-500">FLEET</span>
            </h2>
            <p className="text-sm leading-relaxed text-gray-400">
              Experience the joy of driving your dream car. Reliable, fast, and affordable rentals for every journey.
            </p>
            <div className="text-sm space-y-1 text-gray-400">
              <p>support@drivefleet.com</p>
              <p>+1 (555) 000-1234</p>
            </div>
          </div>

          <div>
            <h3 className="text-white text-base font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {["About Us", "Available Cars", "Terms & Conditions", "Support Center"].map((item) => (
                <li key={item}>
                  <Link href="#" className="hover:text-blue-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white text-base font-semibold mb-5">Connect With Us</h3>
            <div className="flex gap-5 text-xl">
              <a href="#" aria-label="Twitter" className="hover:text-white transition-all"><FaXTwitter /></a>
              <a href="#" aria-label="Facebook" className="hover:text-blue-400 transition-all"><FaFacebook /></a>
              <a href="#" aria-label="Instagram" className="hover:text-pink-500 transition-all"><FaInstagram /></a>
              <a href="#" aria-label="GitHub" className="hover:text-gray-300 transition-all"><FaGithub /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} DriveFleet Car Rental Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
