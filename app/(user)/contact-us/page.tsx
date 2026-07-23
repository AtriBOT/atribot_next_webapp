import type { Metadata } from "next";
import ContactUsClient from "./ContactUsClient";

export const metadata: Metadata = {
  title: "Contact Us | AtriBOT - Robotics Education",
  description: "Get in touch with AtriBOT! Have questions about robotics, electronics, or our STEM courses? We're here to help you on your learning journey.",
  keywords: ["contact AtriBOT", "AtriBOT support", "STEM education questions", "robotics course inquiries"],
  openGraph: {
    title: "Contact Us | AtriBOT - Robotics Education",
    description: "Get in touch with AtriBOT! Have questions about robotics, electronics, or our STEM courses? We're here to help you on your learning journey.",
    type: "website",
    url: "https://atribot.in/contact-us",
    images: [
      {
        url: "/logos/atribot-black.svg",
        width: 1200,
        height: 630,
        alt: "Contact AtriBOT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | AtriBOT - Robotics Education",
    description: "Get in touch with AtriBOT! Have questions about robotics, electronics, or our STEM courses? We're here to help you on your learning journey.",
    images: ["/logos/atribot-black.svg"],
  },
};

export default function ContactUsPage() {
  return <ContactUsClient />;
}
