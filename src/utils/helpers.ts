import { MapLocation } from '../types';

// Haversine formula to calculate distance between two points
export const calculateDistance = (point1: MapLocation, point2: MapLocation): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(point2.lat - point1.lat);
  const dLon = toRad(point2.lng - point1.lng);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(point1.lat)) * Math.cos(toRad(point2.lat)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
};

const toRad = (value: number): number => {
  return value * Math.PI / 180;
};

export const formatDistance = (distance: number): string => {
  if (distance < 1) {
    return `${Math.round(distance * 1000)}m`;
  }
  return `${distance}km`;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getGoogleMapsUrl = (destination: MapLocation, origin?: MapLocation): string => {
  const dest = `${destination.lat},${destination.lng}`;
  if (origin) {
    const orig = `${origin.lat},${origin.lng}`;
    return `https://www.google.com/maps/dir/${orig}/${dest}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${dest}`;
};

// Mock current location (Ranchi, Jharkhand)
export const getCurrentLocation = (): Promise<MapLocation> => {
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
          // Fallback to Ranchi coordinates
          resolve({ lat: 23.3441, lng: 85.3096 });
        }
      );
    } else {
      // Fallback to Ranchi coordinates
      resolve({ lat: 23.3441, lng: 85.3096 });
    }
  });
};