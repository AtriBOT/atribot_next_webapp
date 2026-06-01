

"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in-up">
      {/* Academy Style Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6">
          <Mail className="w-4 h-4" />
          Get in Touch
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Say <span className="text-blue-600">Hello!</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Have a question or just want to chat about robots? We're all ears and ready to help you on your robotics journey.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Information & Help */}
        <div className="space-y-8">
          {/* Main Contact Card */}
          <div className="bg-white rounded-[3rem] border border-gray-100 p-10 shadow-sm relative overflow-hidden group">
            {/* Decorative Blobs */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-purple-50 rounded-full blur-2xl opacity-50"></div>
            
            <div className="relative z-10 space-y-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Contact Info</h2>
                <p className="text-gray-500">Reach out to us through any of these channels. We're here to help!</p>
              </div>

              <div className="space-y-10">
                {[
                  { 
                    title: "Email Us", 
                    value: "atribot360@gmail.com", 
                    icon: Mail, 
                    bg: "bg-purple-50",
                    text: "text-purple-600"
                  },
                  { 
                    title: "Call Us", 
                    value: "+91 7207517297", 
                    icon: Phone, 
                    bg: "bg-green-50",
                    text: "text-green-600"
                  },
                  { 
                    title: "Visit Us", 
                    value: "R&R Colony, pudi, Atchutapuram, Visakhapatnam, AP - 531011", 
                    icon: MapPin, 
                    bg: "bg-orange-50",
                    text: "text-orange-600"
                  }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-6 group/item">
                    <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:rotate-3 transition-all duration-300`}>
                      <item.icon className={`w-7 h-7 ${item.text}`} />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{item.title}</h3>
                      <p className="text-lg font-bold text-gray-900 group-hover/item:text-blue-600 transition-colors leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="bg-white p-8 md:p-10 rounded-[3rem] border border-gray-100 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Send a Message</h2>
          
          {submitSuccess && (
            <div className="mb-8 p-6 bg-green-50 border border-green-100 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-500">
              <p className="text-green-700 font-bold flex items-center gap-2">
                <span className="text-2xl">🎉</span> Awesome! Your message is on its way!
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-bold text-gray-700 ml-1">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="h-12 rounded-xl border-gray-100 bg-gray-50 focus:bg-white focus:ring-blue-600/20 font-medium transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-bold text-gray-700 ml-1">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="hello@example.com"
                  className="h-12 rounded-xl border-gray-100 bg-gray-50 focus:bg-white focus:ring-blue-600/20 font-medium transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject" className="text-sm font-bold text-gray-700 ml-1">Subject</Label>
              <Input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="How can we help?"
                className="h-12 rounded-xl border-gray-100 bg-gray-50 focus:bg-white focus:ring-blue-600/20 font-medium transition-all"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-bold text-gray-700 ml-1">Message</Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us everything..."
                className="min-h-[150px] rounded-xl border-gray-100 bg-gray-50 focus:bg-white focus:ring-blue-600/20 font-medium transition-all resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              variant="blue"
              className="w-full"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  Send Message
                </div>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
  