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
