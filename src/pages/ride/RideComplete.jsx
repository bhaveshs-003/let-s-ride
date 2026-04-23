import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Heart } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { RatingStars } from '../../components/common/RatingStars';
import { Toggle } from '../../components/common/Toggle';
import { useRide } from '../../context/RideContext';
import { useNotification } from '../../context/NotificationContext';
import { formatCurrency } from '../../data/pricing';

const RideComplete = () => {
  const navigate = useNavigate();
  const { currentRide, rateRide } = useRide();
  const { showSuccess } = useNotification();
  
  const [rating, setRating] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!currentRide) {
    navigate('/home');
    return null;
  }

  const handleSubmit = () => {
    if (rating === 0) {
      return;
    }
    
    rateRide(rating, isFavorite);
    setSubmitted(true);
    showSuccess('Thank you for your feedback!');
  };

  const handleGoHome = () => {
    navigate('/home');
  };

  if (submitted) {
    return (
    <div className="min-h-screen bg-nebula-bg flex items-center justify-center px-8 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-success-500/5 blur-[120px] rounded-full"></div>
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center w-full max-w-sm"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', damping: 12 }}
          className="inline-flex items-center justify-center w-32 h-32 glass rounded-[2.5rem] mb-10 border border-success-500/30 shadow-neon-purple/20"
        >
          <CheckCircle size={64} className="text-success-400 drop-shadow-neon" />
        </motion.div>
        
        <h2 className="text-4xl font-black text-white mb-3 tracking-tight">
          Success <span className="text-success-400">Confirmed</span>
        </h2>
        <p className="text-white/40 font-medium mb-12">
          Feedback submitted successfully.
        </p>

        <Button variant="primary" size="full" onClick={handleGoHome} className="py-6 rounded-[2rem] shadow-neon text-xl font-black">
          Return to Portal
        </Button>
      </motion.div>
    </div>
  );
}

return (
  <div className="min-h-screen bg-nebula-bg pb-24 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-full h-[300px] bg-gradient-to-b from-primary-400/5 to-transparent"></div>
    <Header title="Ride Summary" showBack={false} />

    <div className="px-6 py-10 relative z-10">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {/* Success Message */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 glass rounded-[2rem] mb-6 border border-success-500/30 shadow-neon-purple/20">
            <CheckCircle size={48} className="text-success-400 drop-shadow-neon" />
          </div>
          <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
            Ride <span className="text-success-400">Complete</span>
          </h2>
          <p className="text-white/30 font-medium text-sm">
            You have arrived at your destination
          </p>
        </div>

        {/* Fare Summary */}
        <div className="glass rounded-[2rem] p-8 mb-8 border border-white/5 text-center">
          <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-2">Total Fare</span>
          <p className="text-5xl font-black text-primary-400 drop-shadow-neon">
            {formatCurrency(currentRide.finalFare)}
          </p>
        </div>

        {/* Navigator Info */}
        {currentRide.driver && (
          <div className="glass-dark rounded-[2.5rem] p-8 mb-8 border border-white/5">
            <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-6 px-1">Driver Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-xs font-medium">Driver</span>
                <span className="font-extrabold text-white">{currentRide.driver.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-xs font-medium">Vehicle</span>
                <span className="font-extrabold text-white">{currentRide.driver.vehicle}</span>
              </div>
            </div>
          </div>
        )}

        {/* Rating */}
        <div className="glass rounded-[2.5rem] p-8 mb-8 border border-white/5">
          <h3 className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-6 text-center">Rate Your Ride</h3>
          <div className="flex justify-center mb-4">
            <RatingStars
              rating={rating}
              onRate={setRating}
              interactive={true}
              size="xl"
            />
          </div>
          <p className="text-center text-[10px] text-white/20 font-bold uppercase tracking-widest">
            How was your ride?
          </p>
        </div>

        {/* Favorite Toggle */}
        <div className="glass-dark rounded-[2.5rem] p-6 mb-10 border border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${isFavorite ? 'bg-error-500/10 text-error-400 shadow-neon-purple' : 'bg-white/5 text-white/20'}`}>
                <Heart
                  size={24}
                  className={isFavorite ? 'fill-error-400' : ''}
                />
              </div>
              <div>
                <p className="font-extrabold text-white text-sm">Top Rated Driver</p>
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Mark as favorite craft</p>
              </div>
            </div>
            <Toggle enabled={isFavorite} onToggle={() => setIsFavorite(!isFavorite)} />
          </div>
        </div>

        {/* Submit Button */}
        <Button
          variant="primary"
          size="full"
          onClick={handleSubmit}
          disabled={rating === 0}
          className="py-6 rounded-[2rem] shadow-neon text-xl font-black"
        >
          Submit Feedback
        </Button>
      </motion.div>
    </div>
    </div>
  );
};

export default RideComplete;
