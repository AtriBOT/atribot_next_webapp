"use client";

import { useState, use } from "react";
import { getKitBySlug } from "../kits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ChevronLeft, ChevronRight, Star, ChevronDown, ChevronUp, Share2 } from "lucide-react";
import { notFound } from "next/navigation";
import { FaWhatsapp } from 'react-icons/fa';

export default function KitPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const kit = getKitBySlug(resolvedParams.slug);

  if (!kit) {
    notFound();
  }

  const [selectedImage, setSelectedImage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const images = kit.images;

  const handlePreviousImage = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };


  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const handleWhatsAppEnquiry = () => {
    const whatsappNumber = "917207517297";
    const productLink = typeof window !== 'undefined' ? window.location.href : `https://atribot.com/kits/${kit.slug}`;
    const message = `Hi, I'm interested in this product\n\n${kit.name}\n${kit.description}\n\n ${productLink}\n\nPlease provide more details.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  const handleWhatsAppShare = () => {
    const productLink = typeof window !== 'undefined' ? window.location.href : `https://atribot.com/kits/${kit.slug}`;
    const message = `Check out this amazing STEM kit: ${kit.name}\n\n${kit.description}\n\n${productLink}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Gallery */}
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto order-2 lg:order-1">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-15 h-15 lg:w-24 lg:h-24 rounded-xl border-2 transition-all duration-200 overflow-hidden bg-gray-50
                    ${selectedImage === index 
                      ? 'border-blue-500 ring-2 ring-blue-200' 
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <img
                    src={image}
                    alt={`${kit.name} thumbnail ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 order-1 lg:order-2 relative">
              <button
                onClick={handlePreviousImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-md flex items-center justify-center border border-gray-200 hover:border-blue-300 transition-all z-10"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <img
                src={images[selectedImage]}
                alt={kit.name}
                className="max-w-full object-contain transition-opacity duration-200 rounded-xl"
              />
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-md flex items-center justify-center border border-gray-200 hover:border-blue-300 transition-all z-10"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            {/* Badges */}
            {kit.badges && kit.badges.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {kit.badges.map((badge, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200"
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {kit.name}
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {kit.description}
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="text-3xl lg:text-4xl font-bold text-gray-900">
                {formatPrice(kit.price)}
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <Button size="lg" className="w-full">
               <ShoppingCart className="w-5 h-5 mr-2" /> Buy Now
              </Button>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 bg-green-500 text-white hover:bg-green-600 hover:text-white"
                  onClick={handleWhatsAppEnquiry}
                >
                  <FaWhatsapp className="w-5 h-5 mr-2" /> Enquiry
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50"
                  onClick={handleWhatsAppShare}
                >
                  <Share2 className="w-5 h-5 mr-2" /> Share
                </Button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>STEM Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span>Hands-on Learning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span>Safe Materials</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span>Expert Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What's Inside the Kit */}
      {kit.components && kit.components.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">What's Inside the Kit</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {kit.components.map((component, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl flex flex-col items-center border border-gray-200 hover:border-blue-300 transition-colors w-[calc(50%-12px)] sm:w-[calc(33.333%-16px)] md:w-[calc(20%-24px)]"
              >
                <div className="w-full aspect-square bg-white rounded-t-lg mb-3 flex items-center justify-center overflow-hidden">
                  <img
                    src={component.image}
                    alt={component.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <p className="text-center text-sm font-medium text-gray-700 pb-2">
                  {component.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* What Your Child Will Learn */}
      {kit.learningOutcomes && kit.learningOutcomes.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Your Child Will Learn</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hands-on STEM activities designed to build creativity, problem-solving, and robotics skills.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src="https://ik.imagekit.io/Atribot/LMS/build%20your%20own%20circuit.png?updatedAt=1777715738813"
                  alt="Build Your Own Circuit"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Build Your Own Circuit</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Learn electronics and robotics through fun hands-on STEM activities designed for beginners and young innovators.
                </p>
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white">
                  View Learning
                </Button>
              </div>
            </div>

            {/* Right Learning Outcomes */}
            <div className="flex flex-col gap-4">
              {kit.learningOutcomes.map((outcome, index) => (
                <div
                  key={index}
                  className="bg-blue-50 rounded-lg p-4 border border-blue-100 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">{outcome.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Parent Testimonials */}
      {kit.testimonials && kit.testimonials.length > 0 && (
        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">What Parents Say About This Kit</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Parents love the hands-on STEM learning experience and creativity their children develop with this kit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kit.testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:border-blue-300 transition-colors">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{testimonial.review}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-lg">
                        {testimonial.parentName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.parentName}</p>
                      <p className="text-sm text-gray-600">{testimonial.childInfo}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FAQ Section */}
      {kit.faqs && kit.faqs.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything parents need to know before getting started.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {kit.faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 pt-0">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

        {/* CTA Section */}
        <div className="bg-blue-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Start Learning?</h2>
              <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                Get the kit today and help your child develop valuable STEM skills through hands-on learning.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <ShoppingCart className="w-5 h-5 mr-2" /> Buy Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-green-500 text-white hover:bg-green-600 hover:text-white border-green-500"
                onClick={handleWhatsAppEnquiry}
              >
                <FaWhatsapp className="w-5 h-5 mr-2" /> Enquiry on WhatsApp
              </Button>
            </div>
          </div>
        </div>
    </div>
  );
}