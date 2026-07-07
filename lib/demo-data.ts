
export interface Student {
  studentId: string;
  name: string;
  profilePicture: string;
  dateOfBirth: string;
  age: number;
  gender: string;
  class: string;
  schoolName: string;
  email: string;
  parentName: string;
  parentRelationship: string;
  parentMobileNumber: string;
  joinedDate: string;
  currentLevel: number;
}

export interface Course {
  id: string;
  name: string;
  level: number;
  thumbnail: string;
  progress: number;
  isActivated: boolean;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  name: string;
  status: 'completed' | 'in-progress' | 'locked';
}

export interface ProjectSubmission {
  id: string;
  projectName: string;
  projectImage: string;
  courseName: string;
  submissionDate: string;
  status: "pending" | "approved" | "needsChanges";
  teacherFeedback: string;
}

export interface Project {
  id: string;
  name: string;
  image: string;
  submissionStatus: "pending" | "approved";
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockRequirement: string;
}

export interface Stats {
  coursesCompleted: number;
  projectsSubmitted: number;
  badgesEarned: number;
  activatedCourses: number;
  totalBadges: number;
}

export const student: Student = {
  studentId: 'STU-2024-001',
  name: 'Alex',
  profilePicture: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=friendly%20child%20avatar%20cartoon&image_size=square',
  dateOfBirth: '2015-05-15',
  age: 11,
  gender: 'Male',
  class: '6th',
  schoolName: 'Sunrise Public School',
  email: 'alex@example.com',
  parentName: 'John Doe',
  parentRelationship: 'Father',
  parentMobileNumber: '+91 98765 43210',
  joinedDate: '2024-01-10',
  currentLevel: 1,
};

export const courses: Course[] = [
  {
    id: '1',
    name: 'Build Your Own Circuit',
    level: 1,
    thumbnail: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=electronics%20circuit%20board%20with%20LEDs%20colorful%20cartoon&image_size=square',
    progress: 65,
    isActivated: true,
    lessons: [
      { id: '1', name: 'LED', status: 'completed' },
      { id: '2', name: 'Push Switch', status: 'completed' },
      { id: '3', name: 'Tactile Switch', status: 'in-progress' },
      { id: '4', name: 'Two Way Switch', status: 'locked' },
    ],
  },
  {
    id: '2',
    name: 'Robot Explorer',
    level: 2,
    thumbnail: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cute%20robot%20cartoon%20friendly&image_size=square',
    progress: 0,
    isActivated: false,
    lessons: [],
  },
];

export const projects: Project[] = [
  {
    id: '1',
    name: 'LED Flasher',
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=LED%20flasher%20project%20cartoon&image_size=square',
    submissionStatus: 'approved',
  },
  {
    id: '2',
    name: 'Push Button Circuit',
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=push%20button%20circuit%20cartoon&image_size=square',
    submissionStatus: 'pending',
  },
  {
    id: '3',
    name: 'Tactile Switch Demo',
    image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=tactile%20switch%20demo%20cartoon&image_size=square',
    submissionStatus: 'approved',
  },
];

export const projectSubmissions: ProjectSubmission[] = [
  {
    id: '1',
    projectName: 'LED Flasher',
    projectImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=LED%20flasher%20project%20cartoon&image_size=square',
    courseName: 'Build Your Own Circuit',
    submissionDate: '2026-07-01',
    status: 'approved',
    teacherFeedback: 'Excellent work! Your circuit is perfect.',
  },
  {
    id: '2',
    projectName: 'Push Button Circuit',
    projectImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=push%20button%20circuit%20cartoon&image_size=square',
    courseName: 'Build Your Own Circuit',
    submissionDate: '2026-07-05',
    status: 'pending',
    teacherFeedback: '',
  },
  {
    id: '3',
    projectName: 'Simple Alarm System',
    projectImage: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=simple%20alarm%20system%20cartoon&image_size=square',
    courseName: 'Build Your Own Circuit',
    submissionDate: '2026-06-28',
    status: 'needsChanges',
    teacherFeedback: 'Please add a resistor to the LED circuit.',
  },
];

export const badges: Badge[] = [
  {
    id: '1',
    name: 'First Circuit',
    description: 'Complete your first circuit!',
    icon: 'zap',
    isUnlocked: true,
    unlockRequirement: 'Complete first lesson',
  },
  {
    id: '2',
    name: 'LED Master',
    description: 'Master LED circuits',
    icon: 'lightbulb',
    isUnlocked: true,
    unlockRequirement: 'Complete LED lessons',
  },
  {
    id: '3',
    name: 'Switch Wizard',
    description: 'Learn about all switches',
    icon: 'toggle-left',
    isUnlocked: false,
    unlockRequirement: 'Complete all switch lessons',
  },
  {
    id: '4',
    name: 'Circuit Builder',
    description: 'Build 5 circuits',
    icon: 'wrench',
    isUnlocked: false,
    unlockRequirement: 'Build 5 circuits',
  },
  {
    id: '5',
    name: 'Robot Explorer',
    description: 'Start robot course',
    icon: 'bot',
    isUnlocked: false,
    unlockRequirement: 'Activate robot course',
  },
  {
    id: '6',
    name: 'Project Champion',
    description: 'Submit 3 projects',
    icon: 'award',
    isUnlocked: true,
    unlockRequirement: 'Submit 3 projects',
  },
  {
    id: '7',
    name: 'Innovation Star',
    description: 'Get 5 approved projects',
    icon: 'star',
    isUnlocked: false,
    unlockRequirement: 'Get 5 approved projects',
  },
  {
    id: '8',
    name: 'Course Finisher',
    description: 'Complete a full course',
    icon: 'check-circle',
    isUnlocked: false,
    unlockRequirement: 'Complete a full course',
  },
];

export const stats: Stats = {
  coursesCompleted: 0,
  projectsSubmitted: 3,
  badgesEarned: 3,
  activatedCourses: 1,
  totalBadges: 8,
};
