export interface Lesson {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  lessonCount: number;
  lessons: Lesson[];
}

export const coursesData: Course[] = [
  {
    id: "1",
    slug: "build-your-own-circuit",
    title: "Build Your Own Circuit",
    description: "Learn robotics and electronics through fun beginner-friendly STEM activities and hands-on circuit building lessons.",
    image: "https://ik.imagekit.io/Atribot/what%20is%20robotics.png",
    lessonCount: 6,
    lessons: [
      {
        id: 1,
        title: "What is Robotics?",
        description: "Introduction to robotics, STEM learning, and how robots work in everyday life.",
        image: "https://ik.imagekit.io/Atribot/what%20is%20robotics.png",
        duration: "10:00"
      },
      {
        id: 2,
        title: "Unbox the Kit",
        description: "Explore the components included in the Build Your Own Circuit STEM learning kit.",
        image: "https://ik.imagekit.io/Atribot/unbox%20the%20kit.png",
        duration: "08:00"
      },
      {
        id: 3,
        title: "Lighting an LED",
        description: "Learn how LEDs work and build your first simple electronic circuit.",
        image: "https://ik.imagekit.io/Atribot/lighting%20an%20led.png",
        duration: "12:00"
      },
      {
        id: 4,
        title: "Push On/Off Switch",
        description: "Understand how push switches work in electronic circuits and robotics projects.",
        image: "https://ik.imagekit.io/Atribot/push%20on%20off%20switch.png",
        duration: "09:00"
      },
      {
        id: 5,
        title: "Two Way Switch",
        description: "Learn how two-way switches control circuits in different ways.",
        image: "https://ik.imagekit.io/Atribot/two%20way%20switch.png",
        duration: "11:00"
      },
      {
        id: 6,
        title: "Limit Switch",
        description: "Discover how limit switches are used in robotics systems and automation.",
        image: "https://ik.imagekit.io/Atribot/limit%20switch.png",
        duration: "10:00"
      }
    ]
  }
];

export function getCourseBySlug(slug: string): Course | undefined {
  return coursesData.find((course) => course.slug === slug);
}