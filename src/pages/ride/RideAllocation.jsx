import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, Phone, X } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useRide } from '../../context/RideContext';
import { useNotification } from '../../context/NotificationContext';
import { formatCurrency } from '../../data/pricing';

const RideAllocation = () => {
  const navigate = useNavigate();
  const { currentRide, allocateDriver, cancelRide, startRide } = useRide();
  const { showSuccess } = useNotification();
  
  const [searching, setSearching] = useState(true);
  const [progress, setProgress] = useState(0);
  const [negotiatedFare, setNegotiatedFare] = useState(null);

  useEffect(() => {
    // Simulate progress bar
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    // Allocate driver after 5 seconds
    const timer = setTimeout(() => {
      setSearching(false);
      const driver = allocateDriver();
      setNegotiatedFare(currentRide?.finalFare * 0.95); // 5% discount offer
      showSuccess('Driver found!');
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [allocateDriver, currentRide, showSuccess]);

  const handleAccept = () => {
    startRide();
    navigate('/ride/active');
  };

  const handleDecline = () => {
    navigate('/ride/confirm');
  };

  const handleCancel = () => {
    cancelRide();
    navigate('/home');
  };

  if (!currentRide) {
    navigate('/home');
    return null;
  }

  return (
    <div className="min-h-screen bg-nebula-bg relative overflow-hidden flex flex-col">
      <Header title="Connecting to Driver" showBack={false} />

      <div className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
        {searching ? (
          <div className="w-full flex flex-col items-center">
            {/* Pulsing Radar Effect */}
            <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-primary-400 rounded-full"
              ></motion.div>
              <motion.div
                animate={{ scale: [1, 2], opacity: [0.2, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute inset-0 bg-primary-400 rounded-full"
              ></motion.div>
              <div className="relative z-10 p-8 glass rounded-full shadow-neon">
                <Loader2 size={64} className="text-primary-400 animate-spin-slow" />
              </div>
            </div>
            
            <h2 className="text-3xl font-black text-white mb-3 tracking-tight text-center">
              Finding <span className="text-primary-400">Driver</span>
            </h2>
            <p className="text-white/40 font-medium text-center mb-12 max-w-xs leading-relaxed">
              Searching for nearby drivers...
            </p>

            {/* Progress Segmented */}
            <div className="w-full max-w-xs space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Synchronization</span>
                <span className="text-lg font-black text-primary-400">{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="bg-primary-400 h-full shadow-neon"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button 
              onClick={handleCancel}
              className="mt-16 text-error-400/50 hover:text-error-400 font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 transition-colors"
            >
              <X size={14} /> Abort Mission
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full"
          >
            <div className="glass rounded-[2.5rem] p-8 mb-8 border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-success-500/10 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
              
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 glass rounded-[2rem] border border-success-500/30 shadow-neon-purple/20 mb-6">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success-400">
                    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                  </svg>
                </div>
                <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
                  Driver <span className="text-success-400">Found</span>
                </h2>
                <p className="text-white/40 font-medium">Connecting to driver...</p>
              </div>

              {currentRide.driver && (
                <div className="space-y-6 pt-8 border-t border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Driver</span>
                    <span className="font-extrabold text-white text-lg">{currentRide.driver.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Car</span>
                    <span className="font-extrabold text-white">{currentRide.driver.vehicle}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Arrival</span>
                    <span className="font-extrabold text-primary-400">{currentRide.eta} MINS</span>
                  </div>
                  {negotiatedFare && (
                    <div className="flex justify-between items-center pt-6 border-t border-white/10">
                      <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Total Fare</span>
                      <span className="text-3xl font-black text-primary-400 drop-shadow-neon">
                        {formatCurrency(negotiatedFare)}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {negotiatedFare && (
              <div className="space-y-4">
                <Button variant="primary" size="full" onClick={handleAccept} className="py-6 rounded-[2rem] shadow-neon text-lg font-black">
                  Confirm Ride
                </Button>
                <Button variant="secondary" size="full" onClick={handleDecline} className="py-4 rounded-2xl bg-white/5 border-white/5 text-white/60">
                  Decline & Search Again
                </Button>
              </div>
            )}

            <button 
              onClick={handleCancel}
              className="w-full mt-8 text-error-400/40 hover:text-error-400 transition-colors text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <X size={14} /> Cancel Search
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default RideAllocation;
