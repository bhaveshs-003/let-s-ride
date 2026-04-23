import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Splash = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigate('/home', { replace: true });
      } else {
        navigate('/login', { replace: true });
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-nebula-bg flex items-center justify-center relative overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-50">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-primary-400/20 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-nebula-accent/20 blur-[120px] rounded-full animate-float"></div>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center relative z-10 flex flex-col items-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative mb-12"
        >
          {/* Logo Glow */}
          <div className="absolute inset-0 bg-primary-400 blur-[80px] opacity-20 animate-pulse"></div>
          
          <img 
            src="/logo.png" 
            alt="Nebula" 
            className="w-48 h-48 object-contain relative z-10 filter drop-shadow-neon"
          />
        </motion.div>
        
        <h1 className="text-5xl font-black text-white mb-3 tracking-tighter uppercase">
          LET'S <span className="text-primary-400">RIDE</span>
        </h1>
        
        <p className="text-white/40 text-xl font-medium tracking-widest uppercase">
          Elevate your journey
        </p>
      </motion.div>
    </div>
  );
};

export default Splash;
