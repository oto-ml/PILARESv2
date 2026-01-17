
import { Course, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'art', name: 'Art & Design', icon: 'palette', count: 12 },
  { id: 'tech', name: 'Technology', icon: 'terminal', count: 8 },
  { id: 'wellness', name: 'Wellness', icon: 'self_improvement', count: 15 },
  { id: 'language', name: 'Language Arts', icon: 'translate', count: 6 },
  { id: 'gardening', name: 'Gardening', icon: 'potted_plant', count: 9 },
  { id: 'history', name: 'History', icon: 'history_edu', count: 4 },
];

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Mastering Oil Portraits',
    instructor: 'Dr. Elena Vance',
    category: 'Art & Design',
    price: 145,
    duration: '8 Weeks',
    description: 'Explore the timeless techniques of Flemish masters. This 8-week course covers color theory, anatomy, and glazing methods.',
    rating: 5,
    reviews: 24,
    image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800',
    level: 'Beginner',
    schedule: 'Weekday Evenings'
  },
  {
    id: '2',
    title: 'Web Artisanship with Ruby',
    instructor: 'Julian Thorne',
    category: 'Technology',
    price: 210,
    duration: '12 Weeks',
    description: 'A professional introduction to backend architecture focusing on elegant, readable code and robust application logic.',
    rating: 4,
    reviews: 18,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
    level: 'Intermediate',
    schedule: 'Weekend Mornings'
  },
  {
    id: '3',
    title: 'Advanced Hatha Yoga',
    instructor: 'Sarah Chen',
    category: 'Wellness',
    price: 90,
    duration: '4 Weeks',
    description: 'Elevate your practice through mindful alignment and breathwork. Focus on flexibility, strength, and inner stillness.',
    rating: 4.5,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    level: 'Advanced',
    schedule: 'Intensive Workshops'
  },
  {
    id: '4',
    title: 'Organic Soil Science',
    instructor: 'Marcus Bloom',
    category: 'Gardening',
    price: 65,
    duration: '2 Days',
    description: 'Learn the secrets to a thriving garden by understanding the complex biology beneath your feet. Includes soil testing kit.',
    rating: 4,
    reviews: 12,
    image: 'https://images.unsplash.com/photo-1416870230247-d0201fb95189?auto=format&fit=crop&q=80&w=800',
    level: 'Beginner',
    schedule: 'Weekend Mornings'
  },
  {
    id: '5',
    title: 'Ancient Greek Philosophy',
    instructor: 'Dr. Arthur Sterling',
    category: 'History',
    price: 120,
    duration: '6 Weeks',
    description: 'Dive into the foundations of Western thought, from Socrates to Aristotle. Discuss logic, ethics, and the good life.',
    rating: 5,
    reviews: 15,
    image: 'https://images.unsplash.com/photo-1543269664-7eef42226a21?auto=format&fit=crop&q=80&w=800',
    level: 'Intermediate',
    schedule: 'Weekday Evenings'
  },
  {
    id: '6',
    title: 'Creative Writing Workshop',
    instructor: 'Maya Angelou Jr.',
    category: 'Language Arts',
    price: 85,
    duration: '5 Weeks',
    description: 'Unlock your narrative voice through guided prompts, peer review, and professional critique in this intensive lab.',
    rating: 4.8,
    reviews: 31,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800',
    level: 'Beginner',
    schedule: 'Intensive Workshops'
  }
];
