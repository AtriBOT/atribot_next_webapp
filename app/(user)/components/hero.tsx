import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Learn, Build, simulate  {" "} 
                <span className="text-blue-600">AtriBOT</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Turn curiosity into innovation through hands-on robotics, electronics, and coding projects designed for young inventors.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
             <Link href="/store">
              <Button
                variant="blue"
                size="lg"
              >
               <ShoppingCart className="mr-2 h-5 w-5" /> get premium
              </Button>
              </Link>
              <Link href="/courses">
              <Button
                variant="blueOutline"
                size="lg"
              >
                <BookOpen className="mr-2 h-5 w-5" /> Explore simulations
              </Button>
              </Link>
            </div>
          </div>

          {/* Right Side - Hero Image */}
          <div className="relative">
            <Image
              src="/hero-image.svg"
              alt="Kids learning robotics and electronics"
              width={600}
              height={500}
              className="w-full h-auto rounded-2xl"
              priority
              sizes="(max-width: 768px) 100vw, 600px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
