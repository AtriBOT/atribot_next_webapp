import { Cpu, Lightbulb, Users, Rocket } from "lucide-react";

export default function WhyChoose() {
  const features = [
    {
      title: "Hands-on Learning",
      description: "We focus on DIY STEM kits that encourage kids to build, experiment, and learn by doing.",
      icon: <Cpu className="w-8 h-8 text-blue-600" />,
      color: "bg-blue-50",
    },
    {
      title: "Beginner Friendly",
      description: "Our tutorials and courses are designed for absolute beginners, making complex topics easy to understand.",
      icon: <Lightbulb className="w-8 h-8 text-yellow-600" />,
      color: "bg-yellow-50",
    },
    {
      title: "Community Driven",
      description: "Join a growing community of young inventors and parents sharing their projects and learning journey.",
      icon: <Users className="w-8 h-8 text-green-600" />,
      color: "bg-green-50",
    },
    {
      title: "Future Ready",
      description: "Equip your children with essential 21st-century skills in robotics, coding, and electronics.",
      icon: <Rocket className="w-8 h-8 text-purple-600" />,
      color: "bg-purple-50",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-blue-600">AtriBOT?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're on a mission to make STEM education accessible, fun, and engaging for the next generation of innovators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
