import React, { useState } from 'react';
import { Camera, Edit2, MapPin, Phone, Mail, Calendar, Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const TouristProfile: React.FC = () => {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+91 9876543210',
    location: 'Mumbai, Maharashtra',
    dateOfBirth: '1990-05-15',
    bio: 'Travel enthusiast exploring the cultural heritage of India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    preferences: {
      language: 'English',
      currency: 'INR',
      notifications: true,
      newsletter: true
    }
  });

  const handleSave = () => {
    // Save profile logic
    setIsEditing(false);
  };

  const stats = [
    { label: 'Places Visited', value: '12' },
    { label: 'Total Bookings', value: '8' },
    { label: 'Reviews Written', value: '5' },
    { label: 'Member Since', value: '2023' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="card p-8 mb-8">
          <div className="flex items-start gap-6">
            <div className="relative">
              <img 
                src={profile.avatar}
                alt={profile.name}
                className="w-32 h-32 rounded-full object-cover"
              />
              <button className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full hover:bg-primary/90">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
                  <p className="text-gray-600">{profile.bio}</p>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2 btn-primary"
                >
                  <Edit2 className="w-4 h-4" />
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{profile.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Born {new Date(profile.dateOfBirth).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (