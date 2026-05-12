export interface Kit {
  id: number;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  offerPrice?: number | null;
  badges?: string[] | null;
  components?: Component[] | null;
  learningOutcomes?: LearningOutcome[] | null;
  testimonials?: Testimonial[] | null;
  faqs?: FAQ[] | null;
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
