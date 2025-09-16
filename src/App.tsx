import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { 
  Menu, Globe, User, LogOut, Phone, Camera, Edit2, MapPin, 
  Search, Filter, Star, Clock, Calendar, Users, Navigation, 
  Heart, Share, ArrowLeft, ShoppingCart, Shield, Languages,
  Package, DollarSign, TrendingUp, Bell, Settings, Info,
  Hotel, Home, Eye, EyeOff, Save, X, ChevronLeft, ChevronRight
} from 'lucide-react';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  role: 'tourist' | 'guide' | 'artisan' | 'admin';
  avatar?: string;
  phone?: string;
  location?: {
    lat: number;
    lng: number;
  };
}

interface Destination {
  id: string;
  name: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  category: string;
  rating: number;
  price: number;
  duration: string;
  highlights: string[];
  bestTime: string;
}

interface Guide {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  experience: number;
  languages: string[];
  specialties: string[];
  pricePerDay: number;
  location: string;
  verified: boolean;
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  artisanId: string;
  artisanName: string;
  rating: number;
  inStock: boolean;
}

interface Booking {
  id: string;
  userId: string;
  type: 'destination' | 'guide' | 'product';
  itemId: string;
  itemName: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  guests?: number;
}

interface MapLocation {
  lat: number;
  lng: number;
}

// Mock Data
const mockDestinations: Destination[] = [
  {
    id: '1',
    name: 'Netarhat',
    description: 'Queen of Chotanagpur, famous for sunrise and sunset views',
    location: {
      lat: 23.4676,
      lng: 84.2576,
      address: 'Netarhat, Latehar, Jharkhand'
    },
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1464822759844-d150b974c5d0?w=800'
    ],
    category: 'Hill Station',
    rating: 4.5,
    price: 2500,
    duration: '2 Days',
    highlights: ['Sunrise Point', 'Sunset Point', 'Pine Forest'],
    bestTime: 'October to March'
  },
  {
    id: '2',
    name: 'Betla National Park',
    description: 'Wildlife sanctuary with tigers, elephants and diverse flora',
    location: {
      lat: 23.8833,
      lng: 84.1833,
      address: 'Betla, Latehar, Jharkhand'
    },
    images: [
      'https://images.unsplash.com/photo-1549366021-9f761d040a94?w=800',
      'https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=800'
    ],
    category: 'Wildlife',
    rating: 4.3,
    price: 3000,
    duration: '3 Days',
    highlights: ['Tiger Safari', 'Elephant Rides', 'Nature Walks'],
    bestTime: 'November to April'
  },
  {
    id: '3',
    name: 'Ranchi Hill',
    description: 'Capital city viewpoint with temples and scenic beauty',
    location: {
      lat: 23.3441,
      lng: 85.3096,
      address: 'Ranchi Hill, Ranchi, Jharkhand'
    },
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800'
    ],
    category: 'City Attraction',
    rating: 4.1,
    price: 1500,
    duration: '1 Day',
    highlights: ['Pahari Mandir', 'City Views', 'Rock Garden'],
    bestTime: 'Year Round'
  },
  {
    id: '4',
    name: 'Deoghar Temple',
    description: 'Sacred Jyotirlinga temple dedicated to Lord Shiva',
    location: {
      lat: 24.4833,
      lng: 86.7000,
      address: 'Deoghar, Jharkhand'
    },
    images: [
      'https://images.unsplash.com/photo-1580048915913-4f8f5cb481c4?w=800',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800'
    ],
    category: 'Religious',
    rating: 4.8,
    price: 2000,
    duration: '2 Days',
    highlights: ['Baidyanath Temple', 'Nandan Pahar', 'Tapovan'],
    bestTime: 'October to March'
  }
];

const mockGuides: Guide[] = [
  {
    id: '1',
    name: 'Rahul Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rating: 4.8,
    experience: 5,
    languages: ['Hindi', 'English', 'Santali'],
    specialties: ['Wildlife', 'Trekking', 'Cultural Tours'],
    pricePerDay: 1500,
    location: 'Ranchi',
    verified: true
  },
  {
    id: '2',
    name: 'Priya Singh',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    rating: 4.6,
    experience: 3,
    languages: ['Hindi', 'English', 'Bengali'],
    specialties: ['Heritage Sites', 'Photography', 'Adventure'],
    pricePerDay: 1200,
    location: 'Deoghar',
    verified: true
  }
];

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Handwoven Tussar Silk Saree',
    description: 'Traditional Jharkhand silk saree with tribal motifs',
    price: 3500,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400',
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400'
    ],
    category: 'Textiles',
    artisanId: '1',
    artisanName: 'Sunita Devi',
    rating: 4.7,
    inStock: true
  },
  {
    id: '2',
    name: 'Tribal Dokra Art Elephant',
    description: 'Handcrafted brass elephant using traditional Dokra technique',
    price: 2200,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400'
    ],
    category: 'Art & Craft',
    artisanId: '2',
    artisanName: 'Ram Prasad',
    rating: 4.9,
    inStock: true
  }
];

const mockBookings: Booking[] = [
  {
    id: '1',
    userId: '1',
    type: 'destination',
    itemId: '1',
    itemName: 'Netarhat Hill Station',
    date: '2024-12-15',
    status: 'confirmed',
    amount: 2500,
    guests: 2
  }
];

// Utility Functions
const calculateDistance = (point1: MapLocation, point2: MapLocation): number => {
  const R = 6371;
  const dLat = toRad(point2.lat - point1.lat);
  const dLon = toRad(point2.lng - point1.lng);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(point1.lat)) * Math.cos(toRad(point2.lat)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 10) / 10;
};

const toRad = (value: number): number => {
  return value * Math.PI / 180;
};

const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance}km`;
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const getCurrentLocation = (): Promise<MapLocation> => {
  return new Promise((resolve) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          resolve({ lat: 23.3441, lng: 85.3096 });
        }
      );
    } else {
      resolve({ lat: 23.3441, lng: 85.3096 });
    }
  });
};

// Components
const SOSButton: React.FC = () => {
  const handleSOS = () => {
    const emergencyNumber = '100';
    window.open(`tel:${emergencyNumber}`);
  };

  return (
    <button
      onClick={handleSOS}
      className="fixed bottom-6 right-6 bg-accent hover:bg-accent/90 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110 z-50"
      title="Emergency"
    >
      <Phone size={24} />
    </button>
  );
};

const MapPreview: React.FC<{ location: MapLocation; height?: string }> = ({ location, height = '200px' }) => {
  return (
    <div 
      className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden"
      style={{ height }}
    >
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" className="text-gray-300">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      <div className="relative z-10 text-center">
        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mb-2 mx-auto shadow-lg">
          <div className="w-4 h-4 bg-white rounded-full"></div>
        </div>
        <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
          📍 {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
        </div>
      </div>
      
      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
        Map Preview
      </div>
    </div>
  );
};

const Header: React.FC<{
  userRole: 'tourist' | 'guide' | 'artisan' | 'admin';
  onLogout: () => void;
}> = ({ userRole, onLogout }) => {
  const location = useLocation();
  
  const getNavLinks = () => {
    switch (userRole) {
      case 'guide':
        return [
          { path: '/guide/dashboard', label: 'Dashboard' },
          { path: '/guide/bookings', label: 'Bookings' },
          { path: '/guide/profile', label: 'Profile' },
        ];
      case 'artisan':
        return [
          { path: '/artisan/dashboard', label: 'Dashboard' },
          { path: '/artisan/products', label: 'Products' },
          { path: '/artisan/orders', label: 'Orders' },
        ];
      case 'admin':
        return [
          { path: '/admin/dashboard', label: 'Dashboard' },
        ];
      default:
        return [
          { path: '/tourist/home', label: 'Home' },
          { path: '/tourist/explore', label: 'Explore' },
          { path: '/tourist/guides', label: 'Guides' },
          { path: '/tourist/marketplace', label: 'Marketplace' },
          { path: '/tourist/bookings', label: 'Bookings' },
        ];
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to={`/${userRole}/home`} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">J</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Jharkhand Tourism</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {getNavLinks().map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-primary'
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
                <span className="text-sm">English</span>
              </button>
            </div>

            <div className="relative group">
              <button className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors">
                <User className="w-5 h-5" />
              </button>
              <div className="absolute right-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <Link
                  to={`/${userRole}/profile`}
                  className="block px-4 py-2 text-sm hover:bg-gray-50 rounded-t-lg"
                >
                  Profile
                </Link>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm hover:bg-gray-50 rounded-b-lg text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>

            <button className="md:hidden text-gray-600 hover:text-primary">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Page Components
const Login: React.FC<{ onLogin: (role: 'tourist' | 'guide' | 'artisan' | 'admin') => void }> = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'tourist' as 'tourist' | 'guide' | 'artisan' | 'admin'
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(formData.role);
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div 
          className="w-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800)'
          }}
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-white text-center p-8">
            <h1 className="text-5xl font-bold mb-6">Welcome to Jharkhand Tourism</h1>
            <p className="text-xl">Discover the untamed beauty and rich cultural heritage</p>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">J</span>
              </div>
              <span className="font-bold text-2xl text-gray-900">Jharkhand Tourism</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">I am a</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'tourist', label: 'Tourist', icon: '🧳' },
                  { value: 'guide', label: 'Guide', icon: '👨‍🦱' },
                  { value: 'artisan', label: 'Artisan', icon: '🎨' },
                  { value: 'admin', label: 'Admin', icon: '⚙️' }
                ].map((role) => (
                  <label
                    key={role.value}
                    className={`flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.role === role.value
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={formData.role === role.value}
                      onChange={(e) => setFormData({...formData, role: e.target.value as any})}
                      className="sr-only"
                    />
                    <span className="text-lg">{role.icon}</span>
                    <span className="font-medium">{role.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Enter your email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-full btn-primary py-3 text-lg font-medium">
              Sign In
            </button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Demo Credentials:</p>
            <div className="text-xs space-y-1">
              <div>📧 Email: demo@jharkhand.tourism</div>
              <div>🔐 Password: demo123</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TouristHome: React.FC = () => {
  const features = [
    {
      icon: MapPin,
      title: 'Explore',
      description: 'Discover hidden gems and popular destinations across Jharkhand',
      link: '/tourist/explore',
      color: 'bg-primary'
    },
    {
      icon: Users,
      title: 'Guides',
      description: 'Connect with local guides for authentic experiences',
      link: '/tourist/guides',
      color: 'bg-secondary'
    },
    {
      icon: ShoppingCart,
      title: 'Marketplace',
      description: 'Shop authentic handicrafts from local artisans',
      link: '/tourist/marketplace',
      color: 'bg-gold'
    },
    {
      icon: Calendar,
      title: 'Bookings',
      description: 'Manage your trips and reservations',
      link: '/tourist/bookings',
      color: 'bg-accent'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Welcome to Jharkhand</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Discover the untamed beauty, rich culture, and warm hospitality of India's tribal heartland
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tourist/explore" className="btn-primary text-lg px-8 py-4 rounded-xl">
              Start Exploring
            </Link>
            <Link
              to="/tourist/mindmap"
              className="bg-white/20 hover:bg-white/30 text-white font-medium text-lg px-8 py-4 rounded-xl backdrop-blur-sm border border-white/30 transition-all"
            >
              View Jharkhand Map
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Your Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From discovering destinations to booking experiences, we've got you covered
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                >
                  <div className={`w-16 h-16 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

const TouristExplore: React.FC = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Hill Station', 'Wildlife', 'Religious', 'City Attraction'];

  useEffect(() => {
    setTimeout(() => {
      setDestinations(mockDestinations);
      setLoading(false);
    }, 500);
  }, []);

  const filteredDestinations = destinations.filter(dest => {
    const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
    const matchesSearch = dest.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading destinations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-96 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1464822759844-d150b974c5d0?w=1200)'
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Explore Jharkhand</h1>
          <p className="text-xl mb-8">Discover amazing destinations across the state</p>
          
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Main App component
const App: React.FC = () => {
  const [userRole, setUserRole] = useState<'tourist' | 'guide' | 'artisan' | 'admin' | null>(null);

  const handleLogin = (role: 'tourist' | 'guide' | 'artisan' | 'admin') => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  if (!userRole) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Header userRole={userRole} onLogout={handleLogout} />
      <SOSButton />
      <Routes>
        {/* Tourist Routes */}
        {userRole === 'tourist' && (
          <>
            <Route path="/tourist/home" element={<TouristHome />} />
            <Route path="/tourist/explore" element={<TouristExplore />} />
            {/* Add more tourist routes here */}
            <Route path="*" element={<Navigate to="/tourist/home" />} />
          </>
        )}
        {/* Guide, Artisan, Admin routes can be added similarly */}
        {/* Fallback */}
        <Route path="*" element={<Navigate to={`/${userRole}/home`} />} />
      </Routes>
    </Router>
  );
};

export default App;