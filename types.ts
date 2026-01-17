
export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: string;
  price: number;
  duration: string;
  description: string;
  rating: number;
  reviews: number;
  image: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  schedule: 'Weekday Evenings' | 'Weekend Mornings' | 'Intensive Workshops';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}
