

import Image from "next/image";
import Link from "next/link";


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
            <Image
              src="/logos/atribot-white.svg"
              alt="AtriBOT"
              width={150}
              height={40}
              className="h-10 w-auto mb-4"
              priority
            />
            <span className="text-2xl font-bold text-white font-orbitron">Atri<span className="text-[#2b7fff]">BOT</span></span>
            </div>
            <p className="text-gray-300 text-sm max-w-md">
            brings electronics, sensors, and robotics to life with interactive, browser-based simulations for curious young minds.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-6 text-white uppercase tracking-widest">Explore</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Home</Link></li>
              <li><Link href="/simulations" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Simulations</Link></li>
              <li><Link href="/simulations/science" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Science</Link></li>
              <li><Link href="/simulations/technology" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Technology</Link></li>
              <li><Link href="/simulations/engineering" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Engineering</Link></li>
              <li><Link href="/simulations/mathematics" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Mathematics</Link></li>
              <li><Link href="/search" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Search</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-6 text-white uppercase tracking-widest">Support</h3>
            <ul className="space-y-3">
              <li><Link href="/faq" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">FAQ</Link></li>
              <li><Link href="/contact-us" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold mb-6 text-white uppercase tracking-widest">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="/about-us" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/privacy-policy" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link href="/terms-conditions" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Disclaimer</Link></li>
              <li><Link href="/cookie-policy" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Cookie Policy</Link></li>
              <li><Link href="/safety-policy" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Safety Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center md:text-left">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} AtriBOT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
