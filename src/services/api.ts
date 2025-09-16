import axios from 'axios';
import { Destination, Guide, Product, Booking, User } from '../types';
import * as mockApi from './mockApi';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Use mock data for now since we don't have a backend
const USE_MOCK = true;

export const destinationService = {
  getAll: async (): Promise<Destination[]> => {
    if (USE_MOCK) return mockApi.fetchDestinations();
    const response = await api.get('/destinations');
    return response.data;
  },
  
  getById: async (id: string): Promise<Destination | null> => {
    if (USE_MOCK) {
      const destinations = await mockApi.fetchDestinations();
      return destinations.find(d => d.id === id) || null;
    }
    const response = await api.get(`/destinations/${id}`);
    return response.data;
  }
};

export const guideService = {
  getAll: async (): Promise<Guide[]> => {
    if (USE_MOCK) return mockApi.fetchGuides();
    const response = await api.get('/guides');
    return response.data;
  }
};

export const productService = {
  getAll: async (): Promise<Product[]> => {
    if (USE_MOCK) return mockApi.fetchProducts();
    const response = await api.get('/products');
    return response.data;
  }
};

export const bookingService = {
  getUserBookings: async (userId: string): Promise<Booking[]> => {
    if (USE_MOCK) return mockApi.fetchBookings(userId);
    const response = await api.get(`/bookings/user/${userId}`);
    return response.data;
  },
  
  create: async (booking: Omit<Booking, 'id'>): Promise<Booking> => {
    if (USE_MOCK) return mockApi.createBooking(booking);
    const response = await api.post('/bookings', booking);
    return response.data;
  }
};

export default api;