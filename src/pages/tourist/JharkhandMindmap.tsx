/// <reference types="google.maps" />
import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, MapPin, Hotel, Home, Info, Navigation, Phone, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MapLocation, Destination } from '../../types';
import { mockDestinations } from '../../services/mockApi';
import { formatCurrency } from '../../utils/helpers';

interface LocationItem {
  id: string;
  name: string;
  location: MapLocation;
  address: string;
  type: 'destination' | 'hotel' | 'village';
  description?: string;
  images?: string[];
  category?: string;
  rating?: number;
  price?: number;
  duration?: string;
  bestTime?: string;
  highlights?: string[];
}

const JharkhandMindmap: React.FC = () => {
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<LocationItem | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

  // Enhanced location data
  const locations: LocationItem[] = [
    // Destinations from mock data
    ...mockDestinations.map(dest => ({
      id: dest.id,
      name: dest.name,
      location: dest.location,
      address: dest.location.address,
      type: 'destination' as const,
      description: dest.description,
      images: dest.images,
      category: dest.category,
      rating: dest.rating,
      price: dest.price,
      duration: dest.duration,
      bestTime: dest.bestTime,
      highlights: dest.highlights
    })),
    // Hotels
    {
      id: 'h1',
      name: 'Hotel Ranchi Continental',
      location: { lat: 23.3441, lng: 85.3096 },
      address: 'Main Road, Ranchi, Jharkhand',
      type: 'hotel',
      description: 'Luxury hotel in the heart of Ranchi with modern amenities and excellent service.',
      rating: 4.2,
      price: 3500
    },
    {
      id: 'h2',
      name: 'Netarhat Tourist Lodge',
      location: { lat: 23.4676, lng: 84.2576 },
      address: 'Netarhat Hill Station, Latehar, Jharkhand',
      type: 'hotel',
      description: 'Government tourist lodge with stunning sunrise and sunset views.',
      rating: 3.8,
      price: 2200
    },
    {
      id: 'h3',
      name: 'Betla Forest Lodge',
      location: { lat: 23.8833, lng: 84.1833 },
      address: 'Betla National Park, Latehar, Jharkhand',
      type: 'hotel',
      description: 'Eco-friendly lodge inside the national park for wildlife enthusiasts.',
      rating: 4.0,
      price: 2800
    },
    {
      id: 'h4',
      name: 'Deoghar Pilgrimage Inn',
      location: { lat: 24.4833, lng: 86.7000 },
      address: 'Temple Road, Deoghar, Jharkhand',
      type: 'hotel',
      description: 'Comfortable accommodation near the famous Baidyanath Temple.',
      rating: 3.9,
      price: 2000
    },
    // Artisan Villages
    {
      id: 'v1',
      name: 'Dumka Artisan Village',
      location: { lat: 24.2697, lng: 87.2464 },
      address: 'Dumka District, Jharkhand',
      type: 'village',
      description: 'Traditional village known for Sohrai and Khovar art, and handwoven textiles.'
    },
    {
      id: 'v2',
      name: 'Khunti Craft Village',
      location: { lat: 23.0717, lng: 85.2789 },
      address: 'Khunti District, Jharkhand',
      type: 'village',
      description: 'Famous for Dokra metal casting and traditional bamboo crafts.'
    },
    {
      id: 'v3',
      name: 'Saraikela Chhau Village',
      location: { lat: 22.7000, lng: 85.9167 },
      address: 'Saraikela, Jharkhand',
      type: 'village',
      description: 'Birthplace of Chhau dance and traditional mask making.'
    },
    {
      id: 'v4',
      name: 'Gumla Tribal Village',
      location: { lat: 23.0431, lng: 84.5431 },
      address: 'Gumla District, Jharkhand',
      type: 'village',
      description: 'Authentic tribal village showcasing traditional lifestyle and crafts.'
    }
  ];

  useEffect(() => {
    // Check if Google Maps is available
    if (typeof window !== 'undefined' && window.google && window.google.maps) {
      initializeMap();
    } else {
      // Wait for Google Maps to load
      const checkGoogleMaps = setInterval(() => {
        if (window.google && window.google.maps) {
          clearInterval(checkGoogleMaps);
          initializeMap();
        }
      }, 100);

      // Timeout after 10 seconds
      setTimeout(() => {
        clearInterval(checkGoogleMaps);
        if (!mapLoaded) {
          setMapError('Failed to load Google Maps. Please check your internet connection.');
        }
      }, 10000);
    }

    return () => {
      // Cleanup markers
      markersRef.current.forEach(marker => marker.setMap(null));
      markersRef.current = [];
    };
  }, []);

  const initializeMap = () => {
    if (!mapRef.current) return;

    try {
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: 23.6102, lng: 85.2799 }, // Center of Jharkhand
        zoom: 8,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }]
          },
          {
            featureType: 'road',
            elementType: 'labels.icon',
            stylers: [{ visibility: 'off' }]
          }
        ],
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: true
      });

      mapInstanceRef.current = map;
      setMapLoaded(true);

      // Add markers for each location
      addMapMarkers(map);

    } catch (error) {
      console.error('Error initializing map:', error);
      setMapError('Error initializing the map. Please refresh the page.');
    }
  };

  const addMapMarkers = (map: google.maps.Map) => {
    locations.forEach((location) => {
      const markerIcon = getMarkerIcon(location.type);
      
      const marker = new window.google.maps.Marker({
        position: location.location,
        map: map,
        title: location.name,
        icon: markerIcon
      });

      // Add click listener to marker
      marker.addListener('click', () => {
        setSelectedLocation(location);
        map.panTo(location.location);
        map.setZoom(12);
      });

      markersRef.current.push(marker);
    });
  };

  const getMarkerIcon = (type: string) => {
    const iconConfigs = {
      destination: { color: '#588157', symbol: '🏔️' },
      hotel: { color: '#57cc99', symbol: '🏨' },
      village: { color: '#D9AE61', symbol: '🏘️' }
    };

    const config = iconConfigs[type as keyof typeof iconConfigs] || iconConfigs.destination;

    return {
      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="50" viewBox="0 0 40 50">
          <path d="M20 0C8.95 0 0 8.95 0 20c0 15 20 30 20 30s20-15 20-30C40 8.95 31.05 0 20 0z" fill="${config.color}"/>
          <circle cx="20" cy="20" r="12" fill="white"/>
          <text x="20" y="28" text-anchor="middle" font-size="16">${config.symbol}</text>
        </svg>
      `)}`,
      scaledSize: new window.google.maps.Size(40, 50),
      anchor: new window.google.maps.Point(20, 50)
    };
  };

  const handleNavigateToLocation = () => {
    if (!selectedLocation) return;
    const { lat, lng } = selectedLocation.location;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  const handleCallLocation = () => {
    // This would typically call a location-specific number
    window.open('tel:+911234567890');
  };

  const getLocationTypeConfig = (type: string) => {
    const configs = {
      destination: { icon: MapPin, color: 'bg-primary', textColor: 'text-primary' },
      hotel: { icon: Hotel, color: 'bg-secondary', textColor: 'text-secondary' },
      village: { icon: Home, color: 'bg-gold', textColor: 'text-gold' }
    };
    return configs[type as keyof typeof configs] || configs.destination;
  };

  // Fallback map component when Google Maps fails to load
  const FallbackMap = () => (
    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
      <div className="text-center p-8">
        <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-700 mb-2">Map Unavailable</h3>
        <p className="text-gray-500 text-sm">
          {mapError || 'Google Maps is not available. Please check your internet connection.'}
        </p>
        <button 
          onClick={() => window.location.reload()}
          className="btn-primary mt-4"
        >
          Retry
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 font-poppins">
                  Jharkhand Interactive Map
                </h1>
                <p className="text-sm text-gray-600">
                  Explore destinations, hotels, and artisan villages across the state
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Map */}
        <div className="flex-1 relative">
          {mapError && !mapLoaded ? (
            <FallbackMap />
          ) : (
            <div ref={mapRef} className="w-full h-full" />
          )}
          
          {/* Legend */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Info className="w-4 h-4" />
              Legend
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center text-white text-xs">
                  🏔️
                </div>
                <span className="text-sm">Tourist Destinations ({locations.filter(l => l.type === 'destination').length})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-secondary rounded-full flex items-center justify-center text-white text-xs">
                  🏨
                </div>
                <span className="text-sm">Hotels & Lodges ({locations.filter(l => l.type === 'hotel').length})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gold rounded-full flex items-center justify-center text-white text-xs">
                  🏘️
                </div>
                <span className="text-sm">Artisan Villages ({locations.filter(l => l.type === 'village').length})</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4">
            <div className="grid grid-cols-1 gap-3 text-center min-w-[120px]">
              <div>
                <div className="text-2xl font-bold text-primary">
                  {locations.filter(l => l.type === 'destination').length}
                </div>
                <div className="text-xs text-gray-600">Destinations</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-secondary">
                  {locations.filter(l => l.type === 'hotel').length}
                </div>
                <div className="text-xs text-gray-600">Hotels</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gold">
                  {locations.filter(l => l.type === 'village').length}
                </div>
                <div className="text-xs text-gray-600">Villages</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 bg-gray-50 border-l border-gray-200 overflow-y-auto">
          {selectedLocation ? (
            <div className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  getLocationTypeConfig(selectedLocation.type).color
                }`}>
                  {React.createElement(getLocationTypeConfig(selectedLocation.type).icon, {
                    className: "w-6 h-6 text-white"
                  })}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{selectedLocation.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{selectedLocation.address}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    selectedLocation.type === 'destination' ? 'bg-primary/10 text-primary' :
                    selectedLocation.type === 'hotel' ? 'bg-secondary/10 text-secondary' :
                    'bg-gold/10 text-gold'
                  }`}>
                    {selectedLocation.type.charAt(0).toUpperCase() + selectedLocation.type.slice(1)}
                  </span>
                </div>
              </div>

              {selectedLocation.description && (
                <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                  {selectedLocation.description}
                </p>
              )}

              {/* Rating and Price for Hotels/Destinations */}
              {(selectedLocation.rating || selectedLocation.price) && (
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  {selectedLocation.rating && (
                    <div>
                      <div className="font-medium text-gray-900 flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        Rating
                      </div>
                      <div className="text-gray-600">{selectedLocation.rating}/5</div>
                    </div>
                  )}
                  {selectedLocation.price && (
                    <div>
                      <div className="font-medium text-gray-900">Price</div>
                      <div className="text-gray-600">{formatCurrency(selectedLocation.price)}</div>
                    </div>
                  )}
                </div>
              )}

              {/* Destination-specific content */}
              {selectedLocation.type === 'destination' && (
                <div className="space-y-4">
                  {selectedLocation.images && selectedLocation.images.length > 0 && (
                    <img 
                      src={selectedLocation.images[0]} 
                      alt={selectedLocation.name}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                  )}
                  
                  {(selectedLocation.duration || selectedLocation.bestTime || selectedLocation.category) && (
                    <div className="grid grid-cols-1 gap-3 text-sm">
                      {selectedLocation.category && (
                        <div>
                          <div className="font-medium text-gray-900">Category</div>
                          <div className="text-gray-600">{selectedLocation.category}</div>
                        </div>
                      )}
                      {selectedLocation.duration && (
                        <div>
                          <div className="font-medium text-gray-900">Duration</div>
                          <div className="text-gray-600">{selectedLocation.duration}</div>
                        </div>
                      )}
                      {selectedLocation.bestTime && (
                        <div>
                          <div className="font-medium text-gray-900">Best Time</div>
                          <div className="text-gray-600">{selectedLocation.bestTime}</div>
                        </div>
                      )}
                    </div>
                  )}

                  {selectedLocation.highlights && selectedLocation.highlights.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Highlights</h4>
                      <div className="space-y-1">
                        {selectedLocation.highlights.map((highlight: string, index: number) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button 
                      onClick={() => navigate(`/tourist/destination/${selectedLocation.id}`)}
                      className="btn-primary flex-1 text-sm"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              )}

              {/* Hotel-specific content */}
              {selectedLocation.type === 'hotel' && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-600">
                    {selectedLocation.rating ? `Rated ${selectedLocation.rating}/5 stars` : 'Hotel accommodation'}
                  </div>
                  <button className="btn-secondary w-full text-sm">
                    Check Availability
                  </button>
                </div>
              )}

              {/* Village-specific content */}
              {selectedLocation.type === 'village' && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-600">
                    Experience authentic tribal culture and traditional crafts
                  </div>
                  <button 
                    onClick={() => navigate('/tourist/marketplace')}
                    className="w-full py-2 bg-gold text-white rounded-lg text-sm hover:bg-gold/90 transition-colors"
                  >
                    Visit Marketplace
                  </button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 mt-6">
                <button
                  onClick={handleNavigateToLocation}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Directions
                </button>
                <button
                  onClick={handleCallLocation}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <Info className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <h3 className="font-medium mb-2">Select a Location</h3>
              <p className="text-sm">
                Click on any marker on the map to view detailed information about destinations, hotels, and artisan villages in Jharkhand.
              </p>
              
              {/* Location List */}
              <div className="mt-6 space-y-3">
                <h4 className="font-medium text-left text-gray-700">All Locations</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {locations.map((location) => {
                    const config = getLocationTypeConfig(location.type);
                    return (
                      <button
                        key={location.id}
                        onClick={() => {
                          setSelectedLocation(location);
                          if (mapInstanceRef.current) {
                            mapInstanceRef.current.panTo(location.location);
                            mapInstanceRef.current.setZoom(12);
                          }
                        }}
                        className="w-full text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${config.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            {React.createElement(config.icon, { className: "w-4 h-4 text-white" })}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm text-gray-900 truncate">
                              {location.name}
                            </div>
                            <div className="text-xs text-gray-500 truncate">
                              {location.type} • {location.address.split(',')[0]}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JharkhandMindmap;