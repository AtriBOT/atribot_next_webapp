

import Image from "next/image";
import Link from "next/link";


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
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
            <span className="text-2xl font-bold text-white font-orbitron">Atri<span className="text-blue-600">BOT</span></span>
            </div>
            <p className="text-gray-300 text-sm max-w-md">
            brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects designed for curious young minds.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link href="/courses" className="hover:text-blue-400 transition-colors">Courses</Link></li>
              <li><Link href="/store" className="hover:text-blue-400 transition-colors">Store</Link></li>
              <li><Link href="/about-us" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/components" className="hover:text-blue-400 transition-colors">Components</Link></li>
              <li><Link href="/tutorials" className="hover:text-blue-400 transition-colors">Tutorials</Link></li>
              <li><Link href="/projects" className="hover:text-blue-400 transition-colors">Projects</Link></li>
              <li><Link href="/contact-us" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/terms-conditions" className="hover:text-blue-400 transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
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