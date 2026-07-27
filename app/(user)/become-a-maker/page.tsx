
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { 
  Rocket, 
  DollarSign, 
  Shield, 
  User, 
  Globe2, 
  BadgeCheck, 
  Crown, 
  Code, 
  CircuitBoard, 
  Cpu, 
  Wifi, 
  Bot, 
  BookOpen, 
  FileCode, 
  FlaskConical, 
  Image as ImageIcon, 
  Download, 
  RefreshCcw, 
  Pencil, 
  Upload, 
  Share2, 
  CreditCard, 
  Wallet, 
  ChevronDown, 
  Sparkles, 
  CheckCircle2, 
  XCircle,
  Zap,
  Target,
  Layers,
  Award
} from "lucide-react";
import { Button } from "@/components/ui/button";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Become a Maker | Publish Electronics Projects & Earn | AtriBOT",
  description: "Turn your Arduino, ESP32, IoT, and robotics projects into income. Share your knowledge, build your portfolio, and earn 80% of every sale on AtriBOT.",
  keywords: ["become a maker", "sell electronics projects", "Arduino projects", "ESP32 projects", "IoT projects", "robotics tutorials", "creator platform", "AtriBOT maker"],
  alternates: {
    canonical: "https://atribot.in/become-a-maker",
  },
  openGraph: {
    title: "Become a Maker | Publish Electronics Projects & Earn | AtriBOT",
    description: "Turn your Arduino, ESP32, IoT, and robotics projects into income. Earn 80% of every sale.",
    type: "website",
    url: "https://atribot.in/become-a-maker",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "Become an AtriBOT Maker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Become a Maker | Publish Electronics Projects & Earn | AtriBOT",
    description: "Turn your Arduino, ESP32, IoT, and robotics projects into income. Earn 80% of every sale.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default function BecomeAMakerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Become a Maker | AtriBOT",
    "description": "Turn your electronics projects into income. Publish Arduino, ESP32, IoT, and robotics projects and earn 80% of every sale.",
    "url": "https://atribot.in/become-a-maker",
  };

  const whyMakeFeatures = [
    {
      title: "Real Earnings, Not Views",
      description: "Most platforms reward you with likes and views. AtriBOT rewards you with real money from every purchase.",
      icon: <DollarSign className="w-8 h-8 text-green-600" />,
      color: "bg-green-50",
    },
    {
      title: "Keep 80% of Every Sale",
      description: "You do the hard work. You deserve the majority of the revenue. We keep only 20% to run the platform.",
      icon: <Crown className="w-8 h-8 text-amber-600" />,
      color: "bg-amber-50",
    },
    {
      title: "Build Your Portfolio",
      description: "Every project you publish strengthens your professional profile. Impress clients, employers, or universities.",
      icon: <Award className="w-8 h-8 text-purple-600" />,
      color: "bg-purple-50",
    },
    {
      title: "Reach a Global Audience",
      description: "Students, hobbyists, and engineers from around the world visit AtriBOT to learn practical electronics.",
      icon: <Globe2 className="w-8 h-8 text-blue-600" />,
      color: "bg-blue-50",
    },
  ];

const platformComparison = [
  {
    feature: "Content Type",
    other: "Free tutorials and projects",
    atribot: "Free & Premium projects",
  },
  {
    feature: "Monetization",
    other: "Limited earning opportunities",
    atribot: "Sell your projects directly",
  },
  {
    feature: "Creator Revenue",
    other: "No direct project sales",
    atribot: "Keep 80% of every sale",
  },
  {
    feature: "Pricing",
    other: "No project pricing",
    atribot: "Set your own project price",
  },
  {
    feature: "Premium Content",
    other: "Open access only",
    atribot: "Lock circuit diagrams & source code",
  },
  {
    feature: "Payments",
    other: "Not available",
    atribot: "Secure payments with Razorpay",
  },
  {
    feature: "Project Ownership",
    other: "Share projects",
    atribot: "Publish, sell, and manage projects",
  },
  {
    feature: "Creator Dashboard",
    other: "Basic creator tools",
    atribot: "Sales, earnings & analytics",
  },
];

  const whatYouCanPublish = [
    { name: "Arduino Projects", icon: <Cpu className="w-6 h-6" />, color: "bg-blue-50 text-blue-600" },
    { name: "ESP32 Projects", icon: <Wifi className="w-6 h-6" />, color: "bg-cyan-50 text-cyan-600" },
    { name: "Raspberry Pi", icon: <Layers className="w-6 h-6" />, color: "bg-red-50 text-red-600" },
    { name: "IoT Projects", icon: <CircuitBoard className="w-6 h-6" />, color: "bg-green-50 text-green-600" },
    { name: "Robotics", icon: <Bot className="w-6 h-6" />, color: "bg-purple-50 text-purple-600" },
    { name: "Tutorials", icon: <BookOpen className="w-6 h-6" />, color: "bg-amber-50 text-amber-600" },
    { name: "Circuit Diagrams", icon: <Zap className="w-6 h-6" />, color: "bg-yellow-50 text-yellow-600" },
    { name: "Source Code", icon: <Code className="w-6 h-6" />, color: "bg-indigo-50 text-indigo-600" },
    { name: "STEM Projects", icon: <FlaskConical className="w-6 h-6" />, color: "bg-pink-50 text-pink-600" },
  ];

  const projectIncludes = [
    { name: "Cover Image", icon: <ImageIcon className="w-5 h-5" /> },
    { name: "Description", icon: <FileCode className="w-5 h-5" /> },
    { name: "Components List", icon: <Layers className="w-5 h-5" /> },
    { name: "Circuit Diagram", icon: <CircuitBoard className="w-5 h-5" /> },
    { name: "Source Code", icon: <Code className="w-5 h-5" /> },
    { name: "Step-by-Step Guide", icon: <Target className="w-5 h-5" /> },
    { name: "Images & Videos", icon: <ImageIcon className="w-5 h-5" /> },
    { name: "Downloads", icon: <Download className="w-5 h-5" /> },
    { name: "Future Updates", icon: <RefreshCcw className="w-5 h-5" /> },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Create",
      description: "Write your project using the AtriBOT editor. Add rich text, circuits, code, and images.",
      icon: <Pencil className="w-8 h-8" />,
      color: "from-blue-500 to-blue-600",
    },
    {
      step: "2",
      title: "Publish",
      description: "Choose Free or Premium. Set your price. Your work is live to thousands of learners.",
      icon: <Upload className="w-8 h-8" />,
      color: "from-green-500 to-green-600",
    },
    {
      step: "3",
      title: "Sell",
      description: "Buyers purchase premium projects securely through Razorpay. Content is protected until purchase.",
      icon: <CreditCard className="w-8 h-8" />,
      color: "from-purple-500 to-purple-600",
    },
    {
      step: "4",
      title: "Earn",
      description: "Receive 80% of every successful sale. Payouts from your creator dashboard.",
      icon: <Wallet className="w-8 h-8" />,
      color: "from-amber-500 to-amber-600",
    },
  ];

  const whyMakersLove = [
    { text: "Keep 80% of every sale", icon: <DollarSign className="w-5 h-5" /> },
    { text: "Set your own project price", icon: <Target className="w-5 h-5" /> },
    { text: "Protect premium content", icon: <Shield className="w-5 h-5" /> },
    { text: "Build your creator profile", icon: <User className="w-5 h-5" /> },
    { text: "Reach students worldwide", icon: <Globe2 className="w-5 h-5" /> },
    { text: "No monthly publishing fees", icon: <BadgeCheck className="w-5 h-5" /> },
    { text: "Lifetime project ownership", icon: <Crown className="w-5 h-5" /> },
  ];

  const faqs = [
    {
      q: "Who can become a maker?",
      a: "Anyone with electronics, robotics, IoT, or programming projects. Whether you're a student, teacher, engineer, or hobbyist — if you create valuable educational content, you can publish on AtriBOT.",
    },
    {
      q: "Can I publish free projects?",
      a: "Absolutely. You can choose between Free and Premium for every project. Free projects are a fantastic way to build your audience and showcase your expertise.",
    },
    {
      q: "How do I receive payments?",
      a: "Payments are processed securely through Razorpay. Creator payouts are managed from your dashboard and sent on a regular schedule.",
    },
    {
      q: "Can I change my project's price later?",
      a: "Yes. You can update the price or switch between Free and Premium whenever you want from the project editor.",
    },
    {
      q: "Who owns my content?",
      a: "You do. AtriBOT only provides the platform to publish and sell your projects. You retain full ownership of everything you create.",
    },
    {
      q: "Are there any publishing fees?",
      a: "No. There are no monthly fees, no listing fees, and no hidden costs. We only earn when you earn — 20% commission on successful premium sales.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={jsonLd} />

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full translate-x-1/3 -translate-y-1/3 blur-3xl opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl opacity-50"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="text-center lg:text-left space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-700">Creator Program</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
                Become an <span className="text-blue-600">AtriBOT</span> Maker
              </h1>
              <p className="text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                Turn Your Electronics Projects Into Income
              </p>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Share your Arduino, ESP32, IoT, and robotics projects with the world. Whether you create tutorials, circuit designs, or complete projects — AtriBOT helps you publish them and earn money from every sale.
              </p>

              <div className="flex items-center gap-3 justify-center lg:justify-start">
                <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 rounded-xl px-4 py-3">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <div>
                    <span className="text-2xl font-extrabold text-green-700">80%</span>
                    <span className="text-sm font-medium text-green-700 ml-2">of every successful purchase</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="https://docs.google.com/forms/d/e/1FAIpQLSdwRlYvVLNd3b55J7Cuc8b9xWk_ui18KHU_RXZafWpx3xuQoQ/viewform?usp=header">
                  <Button variant="blue" size="lg" className="px-8 py-6 text-lg shadow-lg shadow-blue-200">
                    <Rocket className="mr-2 h-6 w-6" /> Become a Maker
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right - Illustration Card */}
            <div className="relative">
               <img src="/become-a-maker-illustration.png" alt="Become a Maker Illustration" className="w-full h-full object-cover rounded-[3rem]" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY BECOME A MAKER ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Why Become a Maker?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Creating great projects takes time. Most platforms reward creators with views and likes, but not income. AtriBOT gives makers a way to publish high quality projects and earn from their knowledge. Whether you're a student, teacher, engineer, or hobbyist — you can build a portfolio while generating income.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyMakeFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY ATRIBOT (COMPARISON) ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Why <span className="text-blue-600">AtriBOT?</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Not all creator platforms are created equal. Here's how AtriBOT compares.
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
              <div className="p-6 md:p-8 border-r border-gray-100">
                <p className="text-xs md:text-sm font-black text-gray-400 uppercase tracking-widest">Feature</p>
              </div>
              <div className="p-6 md:p-8 border-r border-gray-100 text-center">
                <p className="text-xs md:text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Other Platforms</p>
                <div className="inline-flex items-center gap-1 text-gray-500">
                  <XCircle className="w-4 h-4" />
                  <span className="font-semibold text-sm">Basic</span>
                </div>
              </div>
              <div className="p-6 md:p-8 bg-blue-600/5 text-center border-l-4 border-l-blue-600">
                <p className="text-xs md:text-sm font-black text-blue-600 uppercase tracking-widest mb-2">AtriBOT</p>
                <div className="inline-flex items-center gap-1 text-blue-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="font-bold text-sm">Recommended</span>
                </div>
              </div>
            </div>

            {/* Rows */}
            {platformComparison.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 ${
                  i !== platformComparison.length - 1 ? "border-b border-gray-50" : ""
                }`}
              >
                <div className="p-5 md:p-6 border-r border-gray-50 flex items-center">
                  <p className="font-semibold text-gray-900">{row.feature}</p>
                </div>
                <div className="p-5 md:p-6 border-r border-gray-50 flex items-center justify-center">
                  <p className="text-gray-500 text-center text-sm md:text-base">{row.other}</p>
                </div>
                <div className="p-5 md:p-6 bg-blue-50/30 border-l-4 border-l-blue-600/40 flex items-center justify-center">
                  <p className="text-blue-700 font-bold text-center text-sm md:text-base">{row.atribot}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHAT YOU CAN PUBLISH ===== */}
      <section className="py-20 bg-gradient-to-b from-white via-blue-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              What You Can <span className="text-blue-600">Publish</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Publish almost any electronics or robotics content. The possibilities are endless.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-9 gap-4">
            {whatYouCanPublish.map((item, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl border border-gray-100 p-5 flex flex-col items-center gap-3 text-center hover:shadow-lg hover:-translate-y-1 hover:border-blue-100 transition-all duration-300"
              >
                <div className={`${item.color} w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <p className="font-bold text-gray-900 text-sm leading-tight">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECT INCLUDES + FREE vs PREMIUM ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: What's Included */}
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                What's Included in <span className="text-blue-600">Every Project</span>
              </h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Your project page can include everything a learner needs to build and understand.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectIncludes.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4 hover:border-blue-100 hover:bg-blue-50/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <span className="font-semibold text-gray-800 text-sm">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Free vs Premium */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 self-start">
              {/* Free Card */}
              <div className="bg-white rounded-[2rem] border-2 border-gray-100 p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className="mb-6">
                  <span className="inline-block bg-gray-100 text-gray-700 text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                    Free
                  </span>
                  <h3 className="text-3xl font-extrabold text-gray-900 mb-1">₹0</h3>
                  <p className="text-sm text-gray-500">Forever free</p>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Share your knowledge with everyone. Perfect for beginners, open source projects, and educational content.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Unlimited free projects",
                    "Public profile & portfolio",
                    "Full creator dashboard",
                    "Build your audience",
                  ].map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Premium Card */}
              <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] p-8 text-white shadow-2xl shadow-blue-200 overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
                <div className="relative z-10">
                  <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                    Premium
                  </span>
                  <h3 className="text-3xl font-extrabold mb-1">You Set It</h3>
                  <p className="text-sm text-blue-100">Keep 80% of sales</p>
                </div>
                <div className="relative z-10 mt-6">
                  <p className="text-blue-100 mb-6 leading-relaxed">
                    Premium projects automatically protect circuit diagrams and source code until purchase.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      "Everything in Free",
                      "Set your own price (₹99+)",
                      "Content protection (code & circuits)",
                      "Secure Razorpay payments",
                      "Auto-delivery to buyers",
                    ].map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-white">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              How It <span className="text-blue-600">Works</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From idea to income in 4 simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {howItWorks.map((step, i) => (
              <div key={i} className="relative">
                {/* Connector line (desktop only) */}
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 left-[calc(100%_-_12px)] w-24 h-0.5 bg-gradient-to-r from-gray-200 to-gray-100 -translate-y-1/2 z-0"></div>
                )}
                <div className="relative z-10 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className={`inline-flex items-center justify-center bg-gradient-to-br ${step.color} text-white w-14 h-14 rounded-2xl mb-6 shadow-lg`}>
                    {step.icon}
                  </div>
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700 font-black text-sm mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY MAKERS LOVE ATRIBOT ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Why Makers <span className="text-blue-600">Love AtriBOT</span>
            </h2>
          </div>

          <div className="bg-white rounded-[3rem] border border-gray-100 shadow-xl p-8 md:p-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whyMakersLove.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 bg-gray-50 hover:bg-blue-50 rounded-2xl px-5 py-4 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-gray-100 text-blue-600 flex items-center justify-center shadow-sm group-hover:shadow group-hover:scale-110 transition-all">
                    {item.icon}
                  </div>
                  <span className="font-bold text-gray-800">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know before you start.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-2xl border border-gray-100 p-6 md:p-8 open:shadow-lg transition-shadow"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 pr-6">{faq.q}</h3>
                  <ChevronDown className="w-6 h-6 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed text-base">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-[3rem] p-10 md:p-20 text-center text-white overflow-hidden shadow-2xl shadow-indigo-300/30">
            {/* Decorative blobs */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
            <div className="absolute top-1/2 left-1/4 w-40 h-40 bg-blue-300/30 rounded-full blur-2xl"></div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/15 backdrop-blur-sm rounded-3xl mb-8 ring-1 ring-white/20">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                Ready to Start?
              </h2>
              <p className="text-lg md:text-2xl text-blue-100 mb-4 leading-relaxed font-semibold">
                Build. Publish. Earn.
              </p>
              <p className="text-lg md:text-xl text-blue-100/90 mb-12 leading-relaxed max-w-3xl mx-auto">
                Thousands of students are looking for practical electronics projects. Share your knowledge, grow your audience, and earn from your work.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="https://docs.google.com/forms/d/e/1FAIpQLSdwRlYvVLNd3b55J7Cuc8b9xWk_ui18KHU_RXZafWpx3xuQoQ/viewform?usp=header">
                  <Button
                    variant="orange"
                    size="lg"
                    className="px-10 py-6 text-lg shadow-2xl shadow-orange-300/30 hover:scale-105 transition-transform"
                  >
                    <Rocket className="mr-2 h-6 w-6" /> Become a Maker
                  </Button>
                </Link>
                <Link href="/contact-us">
                  <Button
                    variant="orangeOutline"
                    size="lg"
                    className="px-10 py-6 text-lg bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                  >
                    Talk to Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
