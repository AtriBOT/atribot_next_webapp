
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  FolderOpen,
  Trophy,
  Book,
  Code,
  Cpu,
  Layout,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";
import Link from "next/link";

export default function RightSidebar() {
  const knowledgeHubItems = [
    {
      label: "Components",
      href: "/components",
      icon: <Layout size={20} />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Tutorials",
      href: "/tutorials",
      icon: <Book size={20} />,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "Projects",
      href: "/projects",
      icon: <FolderOpen size={20} />,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Simulations",
      href: "/simulations",
      icon: <Cpu size={20} />,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="space-y-6 sticky top-20 bg-white ">

      {/* Knowledge Hub */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 text-lg">Knowledge Hub</h3>
        <div className="grid grid-cols-2 gap-3">
          {knowledgeHubItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:scale-105 transition-all duration-300"
            >
              <div className={`p-2 rounded-full ${item.color} mb-2`}>
                {item.icon}
              </div>
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Next Kit Level Ad */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 shadow-sm border border-blue-200">
        <h3 className="font-bold text-blue-800 text-lg mb-2">Next Kit Level!</h3>
        <p className="text-blue-700 text-sm mb-4">
          Unlock level 2 with advanced robotics kits and new challenges!
        </p>
        <Button className="w-full bg-blue-600 hover:bg-blue-700">
          Explore Now
          <ChevronRight size={16} className="ml-2" />
        </Button>
      </div>

      {/* Support */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-800 text-lg">Support</h3>
        <div className="space-y-3">
          <Link
            href="#"
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="p-2 bg-green-50 rounded-full text-green-600">
              <MessageCircle size={18} />
            </div>
            <div>
              <p className="font-medium text-gray-800">Chat with Us</p>
              <p className="text-xs text-gray-500">Get instant help</p>
            </div>
          </Link>
          <Link
            href="mailto:support@atribot.com"
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="p-2 bg-blue-50 rounded-full text-blue-600">
              <Mail size={18} />
            </div>
            <div>
              <p className="font-medium text-gray-800">Email Us</p>
              <p className="text-xs text-gray-500">support@atribot.com</p>
            </div>
          </Link>
          <Link
            href="tel:+919876543210"
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="p-2 bg-purple-50 rounded-full text-purple-600">
              <Phone size={18} />
            </div>
            <div>
              <p className="font-medium text-gray-800">Call Us</p>
              <p className="text-xs text-gray-500">+91 98765 43210</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
