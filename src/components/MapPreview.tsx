import React from 'react';
import { MapLocation } from '../types';

interface MapPreviewProps {
  location: MapLocation;
  height?: string;
  zoom?: number;
  showMarker?: boolean;
}

const MapPreview: React.FC<MapPreviewProps> = ({ 
  location, 
  height = '200px', 
  zoom = 13, 
  showMarker = true 
}) => {
  // Always show fallback since we're not using real Google Maps API
  return (
    <div 
      className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center relative overflow-hidden"
      style={{ height }}
    >
      {/* Mock map background */}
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
      
      {/* Mock location marker */}
      {showMarker && (
        <div className="relative z-10 text-center">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mb-2 mx-auto shadow-lg">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
            📍 {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
          </div>
        </div>
      )}
      
      {/* Map unavailable overlay */}
      <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
        Map Preview
      </div>
    </div>
  );
};

export default MapPreview;