import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showSuccess, showError } = useNotification();
  
  const { mode, phone } = location.state || { mode: 'signup', phone: '' };
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!phone) {
      navigate('/login', { replace: true });
    }
  }, [phone, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      
      if (mode === 'login') {
        const result = login(phone);
        if (result.success) {
          showSuccess('Login successful!');
          navigate('/home', { replace: true });
        } else {
          showError('User not found. Please sign up first.');
          setTimeout(() => navigate('/signup', { state: { phone } }), 1500);
        }
      } else {
        navigate('/signup', { state: { phone, otp } });
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-nebula-bg relative overflow-hidden">
      <div className="px-6 pt-16 pb-12 relative z-10">
        <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Verify <span className="text-primary-400">Phone</span></h1>
        <p className="text-white/50 font-medium leading-relaxed">Enter the 6-digit code sent to <span className="text-primary-400 font-bold">{phone}</span></p>
      </div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-6 relative z-10"
      >
        <div className="glass rounded-[2rem] p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="OTP Code"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Enter 6-digit OTP"
              error={error}
              maxLength={6}
            />

            <Button type="submit" variant="primary" size="full" loading={loading}>
              Verify
            </Button>
          </form>

          <div className="mt-6 p-4 bg-accent-50 rounded-lg">
            <p className="text-sm text-accent-900">
              <strong>Demo:</strong> Use any 6-digit number (e.g., 123456)
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OTPVerification;
