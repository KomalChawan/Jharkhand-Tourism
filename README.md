# Jharkhand Tourism Platform

A comprehensive React + TypeScript + Tailwind CSS tourism platform for Jharkhand state, featuring multi-role support for tourists, guides, artisans, and admins.

## 🚀 Features

### Tourist Features
- **Interactive Home Page**: Hero section with stunning visuals and quick access to key features
- **Destination Exploration**: Search and filter destinations with map integration
- **Destination Details**: Comprehensive information with image galleries, maps, and booking
- **Local Guides**: Browse and book verified local guides
- **Artisan Marketplace**: Shop authentic handicrafts from local artisans
- **Booking Management**: Track all bookings and reservations
- **Jharkhand Mindmap**: Interactive map showing all destinations, hotels, and villages
- **Multilingual Support**: English, Hindi, Santali, Bengali, Odia, Urdu, Ho, Mundari

### Guide Features
- **Dashboard**: Performance overview with earnings and booking statistics
- **Booking Management**: Handle tourist requests and schedules
- **Profile Management**: Showcase skills, experience, and verification status

### Artisan Features
- **Product Management**: Upload and manage handcraft products
- **Sales Dashboard**: Track orders, revenue, and performance
- **Marketplace Integration**: Direct sales to tourists

### Admin Features
- **Analytics Dashboard**: Platform-wide statistics and insights
- **User Management**: Oversee all platform users
- **Content Moderation**: Manage destinations, products, and reviews

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Maps**: Google Maps JavaScript API
- **Internationalization**: react-i18next
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── DestinationCard.tsx
│   ├── GuideCard.tsx
│   ├── ProductCard.tsx
│   ├── MapPreview.tsx
│   ├── Header.tsx
│   └── SOSButton.tsx
├── layouts/            # Layout components for different user roles
│   ├── TouristLayout.tsx
│   ├── GuideLayout.tsx
│   ├── ArtisanLayout.tsx
│   └── AdminLayout.tsx
├── pages/              # Page components organized by user role
│   ├── tourist/        # Tourist-specific pages
│   ├── guide/          # Guide-specific pages
│   ├── artisan/        # Artisan-specific pages
│   ├── admin/          # Admin-specific pages
│   └── auth/           # Authentication pages
├── services/           # API and data services
│   ├── api.ts          # Main API service
│   └── mockApi.ts      # Mock data for development
├── utils/              # Utility functions
│   └── helpers.ts      # Distance calculation, formatting, etc.
├── types/              # TypeScript type definitions
│   └── index.ts
├── i18n/               # Internationalization configuration
│   └── config.ts
└── App.tsx             # Main application component
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Maps API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jharkhand-tourism
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   VITE_API_BASE_URL=http://localhost:3001/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Google Maps Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Places API
   - Geocoding API
4. Create credentials (API Key)
5. Add your domain to API Key restrictions
6. Replace `YOUR_GOOGLE_MAPS_API_KEY` in `index.html`

## 🎨 Design System

### Color Palette
- **Primary**: `#588157` (Forest Green)
- **Secondary**: `#57cc99` (Mint Green)
- **Accent**: `#c1121f` (Crimson Red)
- **Cream**: `#fefae0` (Warm Cream)
- **Olive**: `#606c38` (Olive Green)
- **Gold**: `#D9AE61` (Warm Gold)

### Typography
- **Primary Font**: Inter
- **Display Font**: Poppins
- **Font Sizes**: Responsive scaling from mobile to desktop

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Three variants (primary, secondary, accent)
- **Forms**: Clean inputs with focus states
- **Navigation**: Responsive header with role-based menus

## 📱 Responsive Design

The platform is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🌐 Multilingual Support

Currently supports:
- English (en)
- Hindi (hi)
- Santali (sat)

Additional languages can be added by:
1. Adding translations to `src/i18n/config.ts`
2. Using the `useTranslation` hook in components
3. Wrapping text with `t('key')` function

## 🗺️ Maps Integration

### Features
- **Destination Cards**: Small map previews with distance calculation
- **Destination Details**: Full interactive maps with navigation
- **Jharkhand Mindmap**: Comprehensive state map with all locations
- **Distance Calculation**: Haversine formula for accurate distances

### Map Types
- Destinations (red markers)
- Hotels (blue markers)
- Artisan Villages (yellow markers)

## 📊 Mock Data

The application includes comprehensive mock data for:
- 4 Tourist destinations (Netarhat, Betla National Park, Ranchi Hill, Deoghar Temple)
- 2 Local guides with specialties and ratings
- 2 Artisan products (textiles and crafts)
- Sample bookings and user profiles

## 🔐 Authentication

Currently implements role-based mock authentication:
- **Tourist**: Access to exploration and booking features
- **Guide**: Dashboard for managing bookings and profile
- **Artisan**: Product management and sales tracking
- **Admin**: Platform analytics and user management

## 🚨 Emergency Features

- **SOS Button**: Floating emergency button on all screens
- **Emergency Contacts**: Quick access to local emergency services
- **Location Sharing**: Integration with device GPS for safety

## 🔧 Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

## 📈 Performance Optimization

- **Code Splitting**: Route-based code splitting with React.lazy
- **Image Optimization**: Responsive images with lazy loading
- **Bundle Optimization**: Vite's automatic bundle optimization
- **Caching**: Service worker implementation for offline support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Email: support@jharkhandtourism.com
- Documentation: [Link to detailed docs]
- Issues: [GitHub Issues Link]

## 🎯 Future Enhancements

- **Real-time Chat**: Tourist-Guide communication
- **Payment Integration**: Razorpay/Stripe integration
- **Weather API**: Real-time weather information
- **AR Features**: Augmented reality for destination exploration
- **Social Features**: Reviews, ratings, and social sharing
- **Offline Mode**: Progressive Web App capabilities