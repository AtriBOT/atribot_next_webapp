export interface Course {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string | null;
  whatYouWillLearn: string[] | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Kit {
  id: number;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  offerPrice?: number | null;
  components?: Component[] | null;
  learningOutcomes?: LearningOutcome[] | null;
  testimonials?: string[] | null;
  faqs?: string[] | null;
  course?: Course | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Component {
  name: string;
  image: string;
}

export interface LearningOutcome {
  title: string;
}

export interface Testimonial {
  parentName: string;
  childInfo: string;
  rating: number;
  review: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
