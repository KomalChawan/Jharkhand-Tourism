import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Clock, Calendar, Users, Navigation, Heart, Share } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Destination, MapLocation } from '../../types';
import { destinationService } from '../../services/api';
import { formatCurrency, getCurrentLocation, getGoogleMapsUrl } from '../../utils/helpers';
import MapPreview from '../../components/MapPreview';

const TouristDestinationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<MapLocation | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [guests, setGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    if (id) {
      loadDestination(id);
    }
    getCurrentLocation().then(setUserLocation);
  }, [id]);

  const loadDestination = async (destinationId: string) => {
    try {
      const data = await destinationService.getById(destinationId);
      setDestination(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading destination:', error);
      setLoading(false);
    }
  };

  const handleNavigate = () => {
    if (!destination) return;
    const url = getGoogleMapsUrl(destination.location, userLocation || undefined);
    window.open(url, '_blank');
  };

  const handleBookNow = () => {
    if (!destination || !selectedDate) return;
    // Navigate to booking confirmation
    navigate('/tourist/bookings', {
      state: {
        type: 'destination',
        item: destination,
        date: selectedDate,
        guests: guests
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading destination details...</p>
        </div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Destination not found</h2>
          <button
            onClick={() => navigate('/tourist/explore')}
            className="btn-primary"
          >
            Back to Explore
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="relative h-96 rounded-2xl overflow-hidden mb-4">
                <img 
                  src={destination.images[selectedImageIndex]} 
                  alt={destination.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                    <Share className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto">
                {destination.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative h-20 w-20 rounded-lg overflow-hidden flex-shrink-0 ${
                      selectedImageIndex === index ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <img src={image} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Destination Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2 font-poppins">
                    {destination.name}
                  </h1>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{destination.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-5 h-5" />
                      <span>{destination.location.address}</span>
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {destination.category}
                </span>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {destination.description}
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="flex items-center gap-3">
                  <Clock className="w-6 h-6 text-primary" />
                  <div>
                    <div className="font-medium">Duration</div>
                    <div className="text-gray-600">{destination.duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-primary" />
                  <div>
                    <div className="font-medium">Best Time</div>
                    <div className="text-gray-600">{destination.bestTime}</div>
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Highlights</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {destination.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>)}

export default TouristDestinationDetails;
           