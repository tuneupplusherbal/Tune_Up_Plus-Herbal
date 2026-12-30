export interface Ingredient {
  id: string;
  name: string;
  urduName: string;
  description: string;
  benefits: string[];
  scientificName: string;
  image: string;
}

export interface Benefit {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  suitableFor: string[]; // '16+ Years' | 'Adults' | 'Seniors'
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  city: string;
  relation: string;
  text: string;
  rating: number;
  date: string;
  isVerified: boolean;
  avatarSeed: string;
}

export interface ProductPackage {
  id: string;
  name: string;
  volume: string;
  price: number;
  originalPrice: number;
  savedAmount: number;
  badge?: string;
  capsuleCount: number;
  duration: string;
  popular?: boolean;
  image?: string;
  barColor?: 'forest' | 'amber' | 'green' | 'gold';
}

export interface OrderItem {
  packageId: string;
  quantity: number;
}

export interface CartItem {
  pkg: ProductPackage;
  quantity: number;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  packageId: string;
  paymentMethod: 'COD' | 'BankDeposit';
  notes?: string;
}
