import {
  BookOpen,
  Cpu,
  Smartphone,
  Home
} from 'lucide-react'

// ── Categories ──
export const categories = [
  {
    name: 'Books',
    icon: BookOpen,
    color: '#FF6B35',
    bg: '#FFF0EB'
  },
  {
    name: 'Electronics',
    icon: Cpu,
    color: '#3B82F6',
    bg: '#EFF6FF'
  },
  {
    name: 'Tech Gadgets',
    icon: Smartphone,
    color: '#8B5CF6',
    bg: '#F5F3FF'
  },
  {
    name: 'Hostel Essentials',
    icon: Home,
    color: '#10B981',
    bg: '#ECFDF5'
  }
]

// ── Badge Colors ──
export const badgeColors = {
  'Hot Deal':    { bg: '#FEE2E2', text: '#DC2626' },
  'Like New':    { bg: '#D1FAE5', text: '#065F46' },
  'Popular':     { bg: '#FEF3C7', text: '#92400E' },
  'Budget Pick': { bg: '#EDE9FE', text: '#5B21B6' },
  'New':         { bg: '#DBEAFE', text: '#1E40AF' }
}

// ── Products ──
export const products = [
  {
    id: 1,
    title: 'Engineering Mathematics Vol. I & II',
    price: 349,
    originalPrice: 750,
    location: 'Hostel Block A',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop',
    seller: 'Rahul M.',
    sellerId: 'u001',
    condition: 'Good',
    rating: 4.5,
    reviews: 12,
    badge: 'Hot Deal',
    description: 'Complete set of Engineering Maths Vol I and II. Covers all university syllabus topics. Minor highlights on some pages.'
  },
  {
    id: 2,
    title: 'boAt Rockerz 450 Wireless Headphones',
    price: 1199,
    originalPrice: 2499,
    location: 'Girls Hostel C',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    seller: 'Priya S.',
    sellerId: 'u002',
    condition: 'Like New',
    rating: 4.8,
    reviews: 24,
    badge: 'Like New',
    description: 'Used for only 2 months. Comes with original box and charging cable. Battery life excellent.'
  },
  {
    id: 3,
    title: 'Scientific Calculator Casio FX-991EX',
    price: 599,
    originalPrice: 1200,
    location: 'PG Residency',
    category: 'Tech Gadgets',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=300&fit=crop',
    seller: 'Amit K.',
    sellerId: 'u003',
    condition: 'Good',
    rating: 4.3,
    reviews: 8,
    badge: null,
    description: 'Casio FX-991EX with all functions working perfectly. Selling because upgraded to a graphing calculator.'
  },
  {
    id: 4,
    title: 'Electric Kettle + Instant Noodle Maker',
    price: 449,
    originalPrice: 899,
    location: 'Hostel Block D',
    category: 'Hostel Essentials',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    seller: 'Sneha R.',
    sellerId: 'u004',
    condition: 'Good',
    rating: 4.6,
    reviews: 19,
    badge: 'Popular',
    description: 'Perfect hostel combo. Kettle heats up in under 2 minutes. Noodle maker works great. Both in working condition.'
  },
  {
    id: 5,
    title: 'Dell Laptop Bag 15.6" (Waterproof)',
    price: 279,
    originalPrice: 599,
    location: 'Hostel Block B',
    category: 'Tech Gadgets',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
    seller: 'Vikram T.',
    sellerId: 'u005',
    condition: 'Excellent',
    rating: 4.7,
    reviews: 15,
    badge: null,
    description: 'Waterproof Dell bag with multiple compartments. Fits upto 15.6 inch laptops. No scratches or tears.'
  },
  {
    id: 6,
    title: 'NCERT Chemistry Class 12 Full Set',
    price: 199,
    originalPrice: 480,
    location: 'Girls Hostel A',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
    seller: 'Meera G.',
    sellerId: 'u006',
    condition: 'Fair',
    rating: 4.1,
    reviews: 6,
    badge: 'Budget Pick',
    description: 'Full NCERT Chemistry set for Class 12. Some pages have pencil notes which can be erased. Good for revision.'
  },
  {
    id: 7,
    title: 'Mini Table Fan (USB + Battery)',
    price: 329,
    originalPrice: 699,
    location: 'Hostel Block C',
    category: 'Hostel Essentials',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    seller: 'Arjun P.',
    sellerId: 'u007',
    condition: 'Good',
    rating: 4.4,
    reviews: 11,
    badge: null,
    description: 'Dual power mini fan. Works on USB and AA batteries. 3 speed settings. Perfect for hostel rooms.'
  },
  {
    id: 8,
    title: 'Arduino Starter Kit (Unused)',
    price: 799,
    originalPrice: 1500,
    location: 'Tech Hostel',
    category: 'Tech Gadgets',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop',
    seller: 'Rohan S.',
    sellerId: 'u008',
    condition: 'Brand New',
    rating: 4.9,
    reviews: 32,
    badge: 'New',
    description: 'Complete Arduino Uno starter kit. Never opened. Bought for a project that got cancelled. All components sealed.'
  },
  {
    id: 9,
    title: 'JEE Advanced Previous Year Papers',
    price: 149,
    originalPrice: 350,
    location: 'Hostel Block A',
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=300&fit=crop',
    seller: 'Karan T.',
    sellerId: 'u009',
    condition: 'Good',
    rating: 4.2,
    reviews: 9,
    badge: null,
    description: '10 years JEE Advanced papers with solutions. Some pages marked with highlighter. Very useful for exam prep.'
  },
  {
    id: 10,
    title: 'Philips Study Lamp (LED)',
    price: 389,
    originalPrice: 799,
    location: 'Girls Hostel B',
    category: 'Hostel Essentials',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
    seller: 'Ananya R.',
    sellerId: 'u010',
    condition: 'Like New',
    rating: 4.5,
    reviews: 17,
    badge: 'Like New',
    description: 'Philips LED study lamp with adjustable brightness. Eye care technology. Used for one semester only.'
  },
  {
    id: 11,
    title: 'Noise ColorFit Pro Smartwatch',
    price: 1499,
    originalPrice: 3999,
    location: 'Tech Hostel',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    seller: 'Dev M.',
    sellerId: 'u011',
    condition: 'Good',
    rating: 4.3,
    reviews: 21,
    badge: 'Hot Deal',
    description: 'Noise ColorFit Pro with heart rate and SpO2 monitoring. Strap replaced with new one. Battery holds for 5 days.'
  },
  {
    id: 12,
    title: 'Folding Study Table (Wooden)',
    price: 549,
    originalPrice: 1100,
    location: 'Hostel Block D',
    category: 'Hostel Essentials',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    seller: 'Pooja S.',
    sellerId: 'u012',
    condition: 'Good',
    rating: 4.6,
    reviews: 14,
    badge: null,
    description: 'Lightweight wooden folding table. Perfect for studying on bed or floor. Easy to store. Minor scratch on surface.'
  }
]

// ── Mock Orders ──
export const mockOrders = [
  {
    id: 'ORD001',
    productId: 1,
    title: 'Engineering Mathematics Vol. I & II',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop',
    price: 349,
    seller: 'Rahul M.',
    date: '28 Mar 2025',
    status: 'Completed'
  },
  {
    id: 'ORD002',
    productId: 2,
    title: 'boAt Rockerz 450 Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    price: 1199,
    seller: 'Priya S.',
    date: '01 Apr 2025',
    status: 'Confirmed'
  },
  {
    id: 'ORD003',
    productId: 4,
    title: 'Electric Kettle + Instant Noodle Maker',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    price: 449,
    seller: 'Sneha R.',
    date: '03 Apr 2025',
    status: 'Pending'
  }
]

// ── Mock User ──
export const mockUser = {
  id: 'u000',
  name: 'Aditya Sharma',
  email: 'aditya.sharma@university.ac.in',
  university: 'NIT Allahabad',
  hostel: 'Hostel Block B',
  phone: '+91 98765 43210',
  joinDate: 'January 2025',
  avatar: 'AS',
  totalListings: 3,
  totalSales: 7,
  rating: 4.7
}