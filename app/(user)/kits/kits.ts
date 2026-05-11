export interface KitComponent {
  name: string;
  image: string;
}

export interface LearningOutcome {
  title: string;
  icon?: string;
}

export interface Testimonial {
  parentName: string;
  childInfo: string;
  review: string;
  rating: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Kit {
  id: number;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  badges?: string[];
  components?: KitComponent[];
  learningOutcomes?: LearningOutcome[];
  testimonials?: Testimonial[];
  faqs?: FAQ[];
}

export const kitsData: Kit[] = [
  {
    id: 1,
    slug: "build-you-own-circuit-kit",
    name: "Build Your Own Circuit Kit",
    description: "Learn electronics and robotics through fun hands-on STEM activities designed for beginners and young innovators.",
    images: [
      "https://ik.imagekit.io/Atribot/kits/build%20you%20own%20circuit%201.png",
      "https://ik.imagekit.io/Atribot/kits/build%20you%20own%20circuit%202.png",
      "https://ik.imagekit.io/Atribot/kits/build%20you%20own%20circuit%203.png",
      "https://ik.imagekit.io/Atribot/kits/build%20you%20own%20circuit%204.png"
    ],
    price: 2499,
    badges: ["Beginner", "STEM Learning", "DIY Learning"],
    components: [
      { name: "Limit Switch Board", image: "https://ik.imagekit.io/Atribot/limit%20switch%20board.png" },
      { name: "Power Supply Board", image: "https://ik.imagekit.io/Atribot/power%20supply%20board.png" },
      { name: "Two Way Switch", image: "https://ik.imagekit.io/Atribot/two%20way%20switch.png" },
      { name: "Tactile Switch Board", image: "https://ik.imagekit.io/Atribot/Tactile%20switch%20board.png" },
      { name: "LED Board", image: "https://ik.imagekit.io/Atribot/Led%20board.png" },
      { name: "Push On/Off Switch Board", image: "https://ik.imagekit.io/Atribot/push%20on%20off%20switch%20board.png" },
      { name: "Potentiometer Board", image: "https://ik.imagekit.io/Atribot/potentiometer%20board.png" },
      { name: "Buzzer Board", image: "https://ik.imagekit.io/Atribot/buzzer%20board.png" }
    ],
    learningOutcomes: [
      { title: "Robotics Fundamentals" },
      { title: "Basic Electronics" },
      { title: "Hands-on Electronics" },
      { title: "Circuit Basics" },
      { title: "STEM Thinking" },
      { title: "Problem Solving" }
    ],
    testimonials: [
      {
        parentName: "Priya Reddy",
        childInfo: "Parent of Grade 5 Student",
        review: "My son was excited to build real circuits on his own. The kit made STEM learning practical and fun.",
        rating: 5
      },
      {
        parentName: "Suresh Kumar",
        childInfo: "Parent of Grade 6 Student",
        review: "AtriBOT helped my daughter improve problem-solving skills and creativity through hands-on activities.",
        rating: 5
      },
      {
        parentName: "Anitha Rao",
        childInfo: "Parent of Grade 4 Student",
        review: "The guided activities and beginner-friendly projects made robotics learning simple and engaging for kids.",
        rating: 5
      }
    ],
    faqs: [
      {
        question: "Is coding required for this kit?",
        answer: "No. This kit is beginner friendly and designed for kids to learn step-by-step through hands-on activities."
      },
      {
        question: "Is this kit suitable for beginners?",
        answer: "Yes. The activities are designed for students with little or no robotics experience."
      },
      {
        question: "What age group is suitable?",
        answer: "This kit is ideal for kids aged 7 to 12 years who are interested in STEM and robotics learning."
      },
      {
        question: "Does the kit include learning instructions?",
        answer: "Yes. The kit includes guided activities and learning materials to help students build projects easily."
      },
      {
        question: "What can my child build with this kit?",
        answer: "Students can build beginner-friendly electronics and robotics projects like LED circuits, smart lights, and sensor-based activities."
      }
    ]
  },
  {
    id: 2,
    slug: "introduction-to-sensors-kit",
    name: "Introduction to Sensors",
    description: "Learn about different types of sensors and how they work in everyday devices.",
    images: [
      "https://ik.imagekit.io/Atribot/kits/introduction-to-sensors.png"
    ],
    price: 2999,
    badges: ["Intermediate", "STEM Learning"]
  },
  {
    id: 3,
    slug: "wired-and-wireless-bot",
    name: "Wired & Wireless Bot",
    description: "Learn about different types of motors and how they work in everyday devices.",
    images: [
      "https://ik.imagekit.io/Atribot/kits/wired-and-wireless-bot.png"
    ],
    price: 3499,
    badges: ["Intermediate", "Robotics"]
  },
  {
    id: 4,
    slug: "step-into-coding",
    name: "Step into Coding",
    description: "Learn the basics of coding and how to program your robots.",
    images: [
      "https://ik.imagekit.io/Atribot/kits/step-into-coding.png"
    ],
    price: 1999,
    badges: ["Beginner", "Coding"]
  }
];

export function getKitBySlug(slug: string): Kit | undefined {
  return kitsData.find(kit => kit.slug === slug);
}
