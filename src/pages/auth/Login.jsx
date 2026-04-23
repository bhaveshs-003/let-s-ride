import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { validatePhone } from '../../utils/validation';

const Login = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validatePhone(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Store phone for OTP verification
      sessionStorage.setItem('auth_phone', phone);
      navigate('/otp', { state: { mode: 'login', phone } });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-nebula-bg relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-nebula-accent/10 blur-[100px] rounded-full"></div>

      <div className="relative z-10 px-6 pt-16 pb-12">
        <div className="mb-12 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block relative mb-6"
          >
            <div className="absolute inset-0 bg-primary-400 blur-3xl opacity-20"></div>
            <img 
              src="/logo.png" 
              alt="Nebula" 
              className="w-24 h-24 object-contain relative z-10"
            />
          </motion.div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">
            WELCOME TO <span className="text-primary-400 uppercase">LET'S RIDE</span>
          </h1>
          <p className="text-white/40 font-medium tracking-wide">Enter your phone number to continue</p>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="glass rounded-[2rem] p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <Input
              label="Phone Number"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10-digit number"
              error={error}
              icon={Phone}
              maxLength={10}
            />

            <Button type="submit" variant="primary" size="full" loading={loading} className="py-4 rounded-2xl text-lg">
              Get Started
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-white/40">
              New here?{' '}
              <button
                onClick={() => navigate('/signup')}
                className="text-primary-400 font-bold hover:text-primary-300 transition-colors"
              >
                Create Account
              </button>
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 p-6 glass-dark rounded-2xl border border-white/5"
        >
          <p className="text-sm text-white/50 leading-relaxed text-center">
            <span className="text-primary-400 font-bold uppercase tracking-wider text-xs block mb-2">Internal POC</span>
            Use any 10-digit number. For new users, you'll be redirected to complete your galactic profile.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
