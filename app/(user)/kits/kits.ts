export interface KitComponent {
  name: string;
  image: string;
}

export interface Kit {
  id: number;
  slug: string;
  name: string;
  description: string;
  imageurl: string;
  images?: string[];
  price: number;
  badges?: string[];
  components?: KitComponent[];
}

export const kitsData: Kit[] = [
  {
    id: 1,
    slug: "build-you-own-circuit-kit",
    name: "Build Your Own Circuit Kit",
    description: "Learn electronics and robotics through fun hands-on STEM activities designed for beginners and young innovators.",
    imageurl: "https://ik.imagekit.io/Atribot/kits/build%20you%20own%20circuit.png",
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
    ]
  },
  {
    id: 2,
    slug: "introduction-to-sensors-kit",
    name: "Introduction to Sensors",
    description: "Learn about different types of sensors and how they work in everyday devices.",
    imageurl: "https://ik.imagekit.io/Atribot/kits/introduction-to-sensors.png",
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
    imageurl: "https://ik.imagekit.io/Atribot/kits/wired-and-wireless-bot.png",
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
    imageurl: "https://ik.imagekit.io/Atribot/kits/step-into-coding.png",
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
