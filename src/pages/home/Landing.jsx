import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { BottomNav } from '../../components/common/BottomNav';
import { MockMap } from '../../components/map/MockMap';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useRide } from '../../context/RideContext';
import { searchLocations, getCurrentLocation } from '../../data/locations';

const Landing = () => {
  const navigate = useNavigate();
  const { setRideLocations } = useRide();
  
  const [pickup, setPickup] = useState('Current Location');
  const [destination, setDestination] = useState('');
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);

  const currentLocation = getCurrentLocation();

  const handlePickupSearch = (query) => {
    setPickup(query);
    if (query.length > 0 && query !== 'Current Location') {
      setPickupSuggestions(searchLocations(query));
      setShowPickupSuggestions(true);
    } else {
      setShowPickupSuggestions(false);
    }
  };

  const handleDestinationSearch = (query) => {
    setDestination(query);
    if (query.length > 0) {
      setDestinationSuggestions(searchLocations(query));
      setShowDestinationSuggestions(true);
    } else {
      setShowDestinationSuggestions(false);
    }
  };

  const handleSelectPickup = (location) => {
    setPickup(location.name);
    setShowPickupSuggestions(false);
  };

  const handleSelectDestination = (location) => {
    setDestination(location.name);
    setShowDestinationSuggestions(false);
  };

  const handleProceed = () => {
    if (!pickup || !destination) {
      return;
    }

    const pickupLoc = pickup === 'Current Location' ? currentLocation : 
      searchLocations(pickup)[0] || currentLocation;
    const destLoc = searchLocations(destination)[0] || currentLocation;

    setRideLocations(pickupLoc, destLoc);
    navigate('/ride/confirm');
  };

  return (
    <div className="min-h-screen bg-nebula-bg pb-24 relative">
      <Header />
      
      {/* Map - Integrated into background */}
      <div className="h-[60vh] relative">
        <MockMap />
        {/* Gradient Overlay for integration */}
        <div className="absolute inset-0 bg-gradient-to-t from-nebula-bg via-transparent to-transparent"></div>
      </div>

      {/* Floating Search Panel */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative -mt-32 z-10 px-6"
      >
        <div className="glass rounded-[2.5rem] p-8 shadow-neon/10 border-white/5">
          <div className="space-y-6">
            <div className="relative">
              <Input
                label="Pickup Location"
                value={pickup}
                onChange={(e) => handlePickupSearch(e.target.value)}
                placeholder="Starting from..."
                icon={MapPin}
              />
              {showPickupSuggestions && pickupSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-3 glass-dark rounded-2xl shadow-elevated z-20 max-h-48 overflow-y-auto border border-white/10 p-2 space-y-1">
                  {pickupSuggestions.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleSelectPickup(loc)}
                      className="w-full px-4 py-3 text-left hover:bg-white/10 rounded-xl transition-colors border-b border-white/5 last:border-b-0"
                    >
                      <p className="font-bold text-white">{loc.name}</p>
                      <p className="text-xs text-white/50">{loc.address}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <Input
                label="Where to?"
                value={destination}
                onChange={(e) => handleDestinationSearch(e.target.value)}
                placeholder="Enter destination"
                icon={MapPin}
              />
              {showDestinationSuggestions && destinationSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-3 glass-dark rounded-2xl shadow-elevated z-20 max-h-48 overflow-y-auto border border-white/10 p-2 space-y-1">
                  {destinationSuggestions.map((loc) => (
                    <button
                      key={loc.id}
                      onClick={() => handleSelectDestination(loc)}
                      className="w-full px-4 py-3 text-left hover:bg-white/10 rounded-xl transition-colors border-b border-white/5 last:border-b-0"
                    >
                      <p className="font-bold text-white">{loc.name}</p>
                      <p className="text-xs text-white/50">{loc.address}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button
              variant="primary"
              size="full"
              onClick={handleProceed}
              disabled={!pickup || !destination}
              className="py-5 rounded-[1.5rem] shadow-neon text-lg mt-4"
            >
              Search Rides
            </Button>
          </div>
        </div>
      </motion.div>

      <BottomNav />
    </div>
  );
};

export default Landing;
