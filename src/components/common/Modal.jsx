import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  title,
  showClose = true,
  position = 'bottom' // 'bottom' or 'center'
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
          />
          
          {/* Modal Content */}
          {position === 'bottom' ? (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 glass-dark rounded-t-xl max-h-[85vh] overflow-y-auto"
            >
              {title && (
                <div className="sticky top-0 z-10 glass-dark border-b border-white/10 px-4 py-3 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">{title}</h2>
                  {showClose && (
                    <button
                      onClick={onClose}
                      className="touch-target p-2 rounded-lg hover:bg-white/10 transition-colors"
                      aria-label="Close modal"
                    >
                      <X size={24} className="text-white/50" />
                    </button>
                  )}
                </div>
              )}
              <div className="p-4">
                {children}
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, x: "-50%", y: "-50%" }}
              animate={{ scale: 1, opacity: 1, x: "-50%", y: "-50%" }}
              exit={{ scale: 0.9, opacity: 0, x: "-50%", y: "-50%" }}
              className="fixed top-1/2 left-1/2 z-50 glass-dark backdrop-blur-xl rounded-xl w-[90%] max-w-md max-h-[85vh] overflow-y-auto"
            >
              {title && (
                <div className="border-b border-white/10 px-4 py-3 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">{title}</h2>
                  {showClose && (
                    <button
                      onClick={onClose}
                      className="touch-target p-2 rounded-lg hover:bg-white/10 transition-colors"
                      aria-label="Close modal"
                    >
                      <X size={24} className="text-white/50" />
                    </button>
                  )}
                </div>
              )}
              <div className="p-4">
                {children}
              </div>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
};
