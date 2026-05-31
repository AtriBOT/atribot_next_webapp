import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Young inventor{" "}
                <span className="text-blue-600">create here</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Explore robotics, electronics, and DIY STEM learning through hands-on projects, tutorials, and beginner-friendly robotics kits.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
             <Link href="/store">
              <Button
                variant="default"
                size="lg"
              >
               <ShoppingCart className="mr-2 h-4 w-4" /> Buy Our Kits
              </Button>
              </Link>
              <Link href="/courses">
              <Button
                variant="outline"
                size="lg"
              >
                <BookOpen className="mr-2 h-4 w-4" /> Explore Courses
              </Button>
              </Link>
            </div>
          </div>

          {/* Right Side - Hero Image */}
          <div className="relative animate-fade-in-up animation-delay-200">
            <Image
              src="/hero image.svg"
              alt="Kids learning robotics and electronics"
              width={600}
              height={500}
              className="w-full h-auto rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
