import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { PermissionDialog } from '../../components/common/PermissionDialog';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { validateName } from '../../utils/validation';

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signup } = useAuth();
  const { showSuccess, showError } = useNotification();

  const phone = location.state?.phone || '';
  
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!validateName(formData.firstName)) {
      newErrors.firstName = 'First name must be 2-50 characters';
    }
    if (!validateName(formData.lastName)) {
      newErrors.lastName = 'Last name must be 2-50 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showError('Please fix the errors');
      return;
    }

    if (!termsAccepted) {
      showError('Please accept the Terms & Conditions');
      return;
    }

    setShowPermissions(true);
  };

  const handlePermissionGrant = (type) => {
    setLoading(true);
    
    setTimeout(() => {
      const result = signup({
        ...formData,
        phone,
        locationPermission: type
      });

      if (result.success) {
        showSuccess('Account created successfully!');
        navigate('/home', { replace: true });
      } else {
        showError('Failed to create account');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-nebula-bg pb-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-nebula-accent/10 blur-[80px] rounded-full"></div>
      
      <div className="relative z-10">
        <div className="px-6 pt-12 pb-10">
          <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Create <span className="text-nebula-accent">Profile</span></h1>
          <p className="text-white/50 font-medium">Join the Nebula network</p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="px-6"
        >
          <div className="glass rounded-[2rem] p-8 shadow-neon-purple/20">
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Enter first name"
                error={errors.firstName}
              />

              <Input
                label="Middle Name (Optional)"
                value={formData.middleName}
                onChange={(e) => setFormData({ ...formData, middleName: e.target.value })}
                placeholder="Enter middle name"
              />

              <Input
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Enter last name"
                error={errors.lastName}
              />

              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter email address"
              />

              <div className="flex items-start gap-3 pt-4">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 w-4 h-4 text-primary-500 rounded"
                />
                <p className="text-sm text-secondary-700">
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="text-primary-500 font-semibold hover:underline"
                  >
                    Terms & Conditions
                  </button>
                </p>
              </div>

              <Button type="submit" variant="primary" size="full" loading={loading}>
                Create Account
              </Button>
            </form>
          </div>
        </motion.div>
      </div>

      <Modal isOpen={showTerms} onClose={() => setShowTerms(false)} title="Terms & Conditions">
        <div className="h-64 overflow-y-auto text-sm text-secondary-700 space-y-3">
          <p><strong>1. Acceptance of Terms</strong></p>
          <p>By accessing and using the Let's Ride application, you accept and agree to be bound by these terms and conditions.</p>
          
          <p><strong>2. Use of Service</strong></p>
          <p>You agree to use this service for lawful purposes only and in a way that does not infringe the rights of others.</p>
          
          <p><strong>3. Privacy Policy</strong></p>
          <p>Your privacy is important to us. We collect and process your data in accordance with our privacy policy.</p>
          
          <p><strong>4. Limitation of Liability</strong></p>
          <p>Let's Ride shall not be liable for any indirect, incidental, special, consequential or punitive damages.</p>
          
          <p><strong>5. Changes to Terms</strong></p>
          <p>We reserve the right to modify these terms at any time. Continued use constitutes acceptance of modified terms.</p>
        </div>
        <div className="mt-4">
          <Button variant="primary" size="full" onClick={() => setShowTerms(false)}>
            I Understand
          </Button>
        </div>
      </Modal>

      <PermissionDialog
        isOpen={showPermissions}
        onGrant={handlePermissionGrant}
        onDeny={() => handlePermissionGrant('denied')}
      />
    </div>
  );
};

export default Signup;
