import Link from "next/link";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200">
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-700 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl opacity-50"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl mb-8">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to start your invention journey?
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
              Join thousands of young makers who are building the future with AtriBOT. Get your first kit today and start learning!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/store">
                <Button variant="orange" size="lg" className="px-8">
                  Get Started Now
                </Button>
              </Link>
              <Link href="/contact-us">
                <Button variant="orangeOutline" size="lg" className="px-8">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
