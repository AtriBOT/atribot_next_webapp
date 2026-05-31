

"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });

        // Reset success message after 3 seconds
        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        alert(data.error || "Failed to submit form. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-[#f7f7f7] min-h-screen font-nunito pb-20">
      {/* Header Section */}
      <section className="py-16 bg-white border-b-4 border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
              Say <span className="text-[#1cb0f6]">Hello!</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-bold max-w-2xl mx-auto">
              Have a question or just want to chat about robots? We're all ears!
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="bg-white p-8 rounded-[2.5rem] border-b-8 border-r-4 border-gray-200">
              <h2 className="text-3xl font-black text-gray-900 mb-8">Get in Touch</h2>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-[#ce82ff] rounded-2xl flex items-center justify-center shrink-0 border-b-4 border-[#b571e0] transition-transform group-hover:scale-110">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider">Email Us</h3>
                    <p className="text-xl font-bold text-gray-700">atribot360@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-16 h-16 bg-[#58cc02] rounded-2xl flex items-center justify-center shrink-0 border-b-4 border-[#46a302] transition-transform group-hover:scale-110">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider">Call Us</h3>
                    <p className="text-xl font-bold text-gray-700">+91 7207517297</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-16 h-16 bg-[#ffc800] rounded-2xl flex items-center justify-center shrink-0 border-b-4 border-[#e5b400] transition-transform group-hover:scale-110">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-wider">Visit Us</h3>
                    <p className="text-xl font-bold text-gray-700 leading-relaxed">
                      R&R Colony, pudi, Atchutapuram<br />
                      Visakhapatnam, Andhra Pradesh<br />
                      India - 531011
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1cb0f6] p-8 rounded-[2.5rem] border-b-8 border-r-4 border-[#1899d6] text-white">
              <h3 className="text-2xl font-black mb-4">Need Quick Help?</h3>
              <p className="text-lg font-bold mb-8 opacity-90">
                Check out our FAQ section or browse our tutorials for instant answers!
              </p>
              <Button 
                variant="secondary" 
                asChild
                className="bg-white text-[#1cb0f6] hover:bg-gray-100 font-black text-lg py-6 px-8 rounded-2xl border-b-4 border-gray-200 active:border-b-0 active:translate-y-1 transition-all"
              >
                <a href="/courses">Browse Tutorials</a>
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-[3rem] border-b-8 border-r-4 border-gray-200 animate-fade-in-up animation-delay-200">
            <h2 className="text-3xl font-black text-gray-900 mb-8">Send a Message</h2>
            
            {submitSuccess && (
              <div className="mb-8 p-6 bg-[#d7ffb7] border-b-4 border-[#58cc02] rounded-2xl animate-bounce">
                <p className="text-[#46a302] font-black text-lg flex items-center gap-2">
                  <span className="text-2xl">🎉</span> Awesome! Your message is on its way!
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-lg font-black text-gray-700">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="What should we call you?"
                  className="h-14 rounded-2xl border-2 border-b-4 border-gray-200 focus:border-[#1cb0f6] focus:ring-0 font-bold text-lg px-6 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-lg font-black text-gray-700">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Where can we reach you?"
                  className="h-14 rounded-2xl border-2 border-b-4 border-gray-200 focus:border-[#1cb0f6] focus:ring-0 font-bold text-lg px-6 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-lg font-black text-gray-700">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's on your mind?"
                  className="h-14 rounded-2xl border-2 border-b-4 border-gray-200 focus:border-[#1cb0f6] focus:ring-0 font-bold text-lg px-6 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-lg font-black text-gray-700">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us everything..."
                  className="min-h-[150px] rounded-2xl border-2 border-b-4 border-gray-200 focus:border-[#1cb0f6] focus:ring-0 font-bold text-lg p-6 transition-all resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className={`w-full h-16 rounded-2xl font-black text-xl transition-all border-b-8 active:border-b-0 active:translate-y-2 ${
                  isSubmitting 
                    ? "bg-gray-200 text-gray-400 border-gray-300" 
                    : "bg-[#58cc02] text-white border-[#46a302] hover:bg-[#61e002]"
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <Send className="w-6 h-6" />
                    Send Message
                  </div>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
  