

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
            <span className="text-2xl font-bold text-white">Atri<span className="text-blue-600">BOT</span></span>
            </div>
            <p className="text-gray-300 text-sm max-w-md">
            brings robotics and electronics learning to life with DIY STEM kits, coding challenges, and interactive projects designed for curious young minds.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/articles">Articles</Link></li>
              <li><Link href="/courses">Courses</Link></li>
              <li><Link href="/store">Store</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/components">Components</Link></li>
              <li><Link href="/tutorials">Tutorials</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/blogs">Blogs</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/about-us">About Us</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
            <p>&copy; 2024 AtriBOT. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/terms-conditions" className="hover:text-white transition-colors duration-200">
                Terms and Conditions
              </Link>
              <Link href="/privacy-policy" className="hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}