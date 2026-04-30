export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  discountedPrice?: number;
  image: string;
  category: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'mentor' | 'admin';
  referralCode?: string;
  referredBy?: string;
  totalEarnings: number;
}
