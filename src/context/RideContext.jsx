import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateMockRides } from '../data/rides';
import { getRandomDriver } from '../data/drivers';
import { calculateFare } from '../data/pricing';
import { calculateDistance as getDistance } from '../data/locations';

const RideContext = createContext(null);

export const useRide = () => {
  const context = useContext(RideContext);
  if (!context) {
    throw new Error('useRide must be used within a RideProvider');
  }
  return context;
};

export const RideProvider = ({ children }) => {
  const [rideHistory, setRideHistory, removeRideHistory] = useLocalStorage('rider_rides', generateMockRides());
  const [currentRide, setCurrentRide] = useState(null);
  const [rideState, setRideState] = useState('idle'); // idle, searching, allocated, active, completed

  // Ride setup
  const setRideLocations = useCallback((pickup, destination) => {
    const distance = getDistance(pickup, destination);
    setCurrentRide(prev => ({
      ...prev,
      pickup,
      destination,
      distance: Math.round(distance * 10) / 10 // Round to 1 decimal
    }));
  }, []);

  const setCabType = useCallback((cabType) => {
    if (!currentRide || !currentRide.distance) return;
    
    const fare = calculateFare(cabType, currentRide.distance);
    setCurrentRide(prev => ({
      ...prev,
      cabType,
      suggestedFare: fare,
      finalFare: fare
    }));
  }, [currentRide]);

  const updateFare = useCallback((newFare) => {
    if (!currentRide || !currentRide.suggestedFare) return;
    
    const minFare = currentRide.suggestedFare * 0.9; // 10% reduction max
    const adjustedFare = Math.max(newFare, minFare);
    
    setCurrentRide(prev => ({
      ...prev,
      finalFare: adjustedFare
    }));
  }, [currentRide]);

  // Ride allocation simulation
  const startRideSearch = useCallback(() => {
    setRideState('searching');
  }, []);

  const allocateDriver = useCallback(() => {
    const driver = getRandomDriver();
    const eta = Math.floor(Math.random() * 10) + 3; // 3-12 minutes
    
    setCurrentRide(prev => ({
      ...prev,
      driver,
      eta,
      rideOTP: Math.floor(100000 + Math.random() * 900000).toString()
    }));
    
    setRideState('allocated');
    return driver;
  }, []);

  const startRide = useCallback(() => {
    setRideState('active');
  }, []);

  const completeRide = useCallback(() => {
    if (!currentRide) return;

    const completedRide = {
      id: `ride_${Date.now()}`,
      pickup: currentRide.pickup,
      destination: currentRide.destination,
      driver: currentRide.driver,
      cabType: currentRide.cabType,
      fare: currentRide.finalFare,
      distance: currentRide.distance,
      date: new Date().toISOString(),
      status: 'completed',
      rating: null
    };

    setRideHistory(prev => [completedRide, ...prev]);
    setRideState('completed');
  }, [currentRide, setRideHistory]);

  const cancelRide = useCallback(() => {
    setCurrentRide(null);
    setRideState('idle');
  }, []);

  const rateRide = useCallback((rating, isFavorite = false) => {
    if (!currentRide) return;

    setRideHistory(prev => 
      prev.map(ride => 
        ride.id === currentRide.id 
          ? { ...ride, rating, isFavorite }
          : ride
      )
    );

    setCurrentRide(prev => ({
      ...prev,
      rating,
      isFavorite
    }));
  }, [currentRide, setRideHistory]);

  const value = {
    currentRide,
    rideState,
    rideHistory,
    setRideLocations,
    setCabType,
    updateFare,
    startRideSearch,
    allocateDriver,
    startRide,
    completeRide,
    cancelRide,
    rateRide
  };

  return <RideContext.Provider value={value}>{children}</RideContext.Provider>;
};
