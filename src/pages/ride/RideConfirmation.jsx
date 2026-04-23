import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Briefcase } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { MockMap } from '../../components/map/MockMap';
import { useRide } from '../../context/RideContext';
import { cabTypes, formatCurrency, getMinimumPrice } from '../../data/pricing';

const RideConfirmation = () => {
  const navigate = useNavigate();
  const { currentRide, setCabType, updateFare, startRideSearch } = useRide();
  const [selectedCab, setSelectedCab] = useState(null);
  const [bounty, setBounty] = useState(0);

  if (!currentRide || !currentRide.distance) {
    navigate('/home');
    return null;
  }

  const handleSelectCab = (cab) => {
    setSelectedCab(cab);
    setCabType(cab.id);
    const baseFare = cab.base + (cab.perMile * currentRide.distance);
    const adjustedFare = baseFare + (baseFare * (bounty / 100));
    updateFare(adjustedFare);
  };

  const handleBountyChange = (newBounty) => {
    const val = parseInt(newBounty);
    setBounty(val);
    if (selectedCab) {
      const baseFare = selectedCab.base + (selectedCab.perMile * currentRide.distance);
      const adjustedFare = baseFare + (baseFare * (val / 100));
      updateFare(adjustedFare);
    }
  };

  const handleBookRide = () => {
    if (!selectedCab) return;
    startRideSearch();
    navigate('/ride/allocation');
  };

  return (
    <div className="min-h-screen bg-nebula-bg pb-24">
      <Header title="Confirm Ride" showBack />

      {/* Map Preview */}
      <div className="h-[40vh] relative">
        <MockMap 
          pickup={currentRide.pickup} 
          destination={currentRide.destination} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nebula-bg to-transparent"></div>
      </div>

      {/* Trip Info Overlay */}
      <div className="px-6 -mt-20 relative z-10">
        <motion.div
  // ... existing trip info ...
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-[2rem] p-6 mb-8 border-white/5"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-primary-400 rounded-full shadow-neon"></div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Departure</p>
                <p className="font-bold text-white text-lg">{currentRide.pickup.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-nebula-accent rounded-full shadow-neon-purple text-xl"></div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Arrival</p>
                <p className="font-bold text-white text-lg">{currentRide.destination.name}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex justify-between items-center text-sm">
              <span className="text-white/50">Total Distance</span>
              <span className="font-extrabold text-primary-400">{currentRide.distance} MILES</span>
            </div>
          </div>
        </motion.div>

        {/* Cab Selection */}
        <h2 className="text-xl font-extrabold text-white mb-4 px-2 tracking-tight">Vehicle Class</h2>
        <div className="flex flex-col gap-4 pb-6">
          {cabTypes.map((cab) => {
            const fare = cab.base + (cab.perMile * currentRide.distance);
            const isSelected = selectedCab?.id === cab.id;
            
            return (
              <Card
                key={cab.id}
                onClick={() => handleSelectCab(cab)}
                className={`flex items-center p-4 rounded-3xl border-2 transition-all duration-300 relative overflow-hidden ${
                  isSelected 
                    ? 'border-primary-400 bg-primary-400/10 shadow-neon' 
                    : 'border-white/5 bg-white/5 grayscale opacity-70'
                }`}
              >
                {/* 3D Vehicle Preview */}
                <div className="w-24 h-16 relative flex-shrink-0">
                  <img 
                    src={cab.image} 
                    alt={cab.name} 
                    className={`w-full h-full object-contain transition-transform duration-500 ${isSelected ? 'scale-110' : 'scale-100'}`}
                  />
                  {isSelected && (
                    <div className="absolute inset-0 bg-primary-400/20 blur-xl rounded-full -z-10"></div>
                  )}
                </div>

                <div className="flex-grow px-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-extrabold text-white text-lg leading-tight">{cab.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{cab.type}</span>
                        <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                        <div className="flex items-center gap-1 text-[10px] text-white/40 font-bold uppercase tracking-widest">
                          <Users size={10}/> {cab.capacity}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0 pr-2">
                  <p className="text-xl font-black text-white">
                    {formatCurrency(fare)}
                  </p>
                  <p className="text-[9px] text-white/20 font-bold uppercase tracking-[0.1em] mt-0.5">
                    ESTIMATED
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Custom Fare Adjustment */}
        {selectedCab && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-2"
          >
            <div className="glass-dark rounded-[2rem] p-6 border border-white/5">
              <div className="flex justify-between items-center mb-6">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">
                  Bounty Adjustment
                </label>
                <span className="px-3 py-1 rounded-full bg-primary-400/20 text-primary-400 text-[10px] font-black tracking-tighter">
                  +{bounty}%
                </span>
              </div>
              
              <div className="px-2">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={bounty}
                  onChange={(e) => handleBountyChange(e.target.value)}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary-400 hover:accent-primary-300 transition-all shadow-neon-small"
                />
                <div className="flex justify-between mt-3 px-1">
                  <span className="text-[10px] font-bold text-white/20 uppercase">Standard</span>
                  <span className="text-[10px] font-bold text-white/20 uppercase">Priority</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 text-center">
                <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-1">Total Fare</p>
                <p className="text-4xl font-black text-white tracking-tighter">
                  {formatCurrency(currentRide.finalFare || currentRide.suggestedFare)}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Book Button */}
        <div className="mt-8">
          <Button
            variant="primary"
            size="full"
            onClick={handleBookRide}
            disabled={!selectedCab}
            className="py-6 rounded-[2rem] shadow-neon text-xl font-black"
          >
            Confirm Booking
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RideConfirmation;
