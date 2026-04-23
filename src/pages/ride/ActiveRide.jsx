import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Flag, X } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { Modal } from '../../components/common/Modal';
import { MockMap } from '../../components/map/MockMap';
import { useRide } from '../../context/RideContext';
import { useNotification } from '../../context/NotificationContext';

const ActiveRide = () => {
  const navigate = useNavigate();
  const { currentRide, completeRide, cancelRide } = useRide();
  const { showSuccess } = useNotification();
  
  const [driverPosition, setDriverPosition] = useState({ x: 20, y: 70 });
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');

  // Simulate driver movement
  useEffect(() => {
    const interval = setInterval(() => {
      setDriverPosition(prev => ({
        x: Math.min(prev.x + 5, 50),
        y: Math.max(prev.y - 3, 40)
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleCompleteRide = () => {
    completeRide();
    showSuccess('Ride completed!');
    navigate('/ride/complete');
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this ride?')) {
      cancelRide();
      navigate('/home');
    }
  };

  const handleReport = () => {
    setShowReportModal(true);
  };

  const submitReport = () => {
    if (reportReason) {
      showSuccess('Report submitted. We\'ll review it shortly.');
      setShowReportModal(false);
      setReportReason('');
    }
  };

  if (!currentRide || !currentRide.driver) {
    navigate('/home');
    return null;
  }

  return (
    <div className="min-h-screen bg-nebula-bg pb-24 relative overflow-hidden">
      <Header title="Finding Driver" showBack={false} />

      {/* Map - Full Integration */}
      <div className="h-[45vh] relative">
        <MockMap
          pickup={currentRide.pickup}
          destination={currentRide.destination}
          showDriver={true}
          driverPosition={driverPosition}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nebula-bg via-transparent to-transparent"></div>
      </div>

      {/* Ride Info Panel */}
      <div className="px-6 -mt-20 relative z-10 space-y-6">
        {/* OTP Display - High Emphasis */}
        <div className="glass rounded-[2rem] p-8 border border-primary-400/30 shadow-neon/10">
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4 text-center">Security Verification Code</p>
          <div className="flex justify-center gap-4">
            {currentRide.rideOTP.split('').map((char, i) => (
              <div key={i} className="w-12 h-16 glass rounded-xl flex items-center justify-center text-3xl font-black text-primary-400 border border-white/10">
                {char}
              </div>
            ))}
          </div>
          <p className="text-[10px] text-white/20 text-center mt-4 font-medium italic">
            Share this code with your driver
          </p>
        </div>

        {/* Navigator & Craft Details */}
        <div className="glass-dark rounded-[2.5rem] p-8 border border-white/5 space-y-8">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-white text-xl tracking-tight">Driver Details</h3>
            <div className="px-3 py-1 bg-primary-400/10 rounded-full border border-primary-400/20">
              <span className="text-[10px] font-black text-primary-400 uppercase tracking-widest">{currentRide.eta} MINS AWAY</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-8 gap-x-6">
            <div>
              <p className="font-extrabold text-white text-lg">{currentRide.driver.name}</p>
            </div>
            <div>
              <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">Vehicle</span>
              <p className="font-extrabold text-white text-lg">{currentRide.driver.vehicle}</p>
            </div>
            <div>
              <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">License Plate</span>
              <p className="font-extrabold text-primary-400 tracking-wider uppercase">{currentRide.driver.plate}</p>
            </div>
            <div>
              <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">Car Color</span>
              <p className="font-extrabold text-white/60">{currentRide.driver.color}</p>
            </div>
          </div>

          <Button variant="outline" size="full" className="py-5 rounded-2xl border-white/10 bg-white/5 text-white/80 mt-4">
            <Phone size={18} />
            Contact Driver
          </Button>
        </div>

        {/* Critical Actions */}
        <div className="space-y-4">
          <Button variant="primary" size="full" onClick={handleCompleteRide} className="py-6 rounded-[2rem] shadow-neon text-lg font-black">
            Confirm Arrival
          </Button>
          <div className="flex gap-4">
            <Button variant="secondary" size="full" onClick={handleReport} className="py-4 rounded-2xl bg-white/5 border-white/5 text-white/40">
              <Flag size={18} />
              Report
            </Button>
            <Button variant="danger" size="full" onClick={handleCancel} className="py-4 rounded-2xl bg-error-500/10 border-error-500/20 text-error-400">
              <X size={14} />
              Cancel Ride
            </Button>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <Modal isOpen={showReportModal} onClose={() => setShowReportModal(false)} title="Report Issue">
        <div className="space-y-4">
          <p className="text-sm text-secondary-600">Select a reason for your report:</p>
          
          <div className="space-y-2">
            {['Driver was rude', 'Unsafe driving', 'Wrong route taken', 'Vehicle condition', 'Other'].map((reason) => (
              <label key={reason} className="flex items-center gap-3 p-3 border border-secondary-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="report"
                  value={reason}
                  checked={reportReason === reason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-4 h-4 text-primary-500"
                />
                <span className="text-sm text-secondary-700">{reason}</span>
              </label>
            ))}
          </div>

          <Button
            variant="primary"
            size="full"
            onClick={submitReport}
            disabled={!reportReason}
          >
            Submit Report
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default ActiveRide;
