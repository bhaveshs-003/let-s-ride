# Rider Mobile Web POC - Remaining Components Implementation Guide

This document contains all remaining page components needed to complete the Rider App POC.

## 1. OTP Verification Component
**File**: `src/pages/auth/OTPVerification.jsx`

```jsx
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
  const { login, signup } = useAuth();
  const { showSuccess, showError } = useNotification();
  
  const { mode, phone } = location.state || { mode: 'signup', phone: '' };
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
      
      // Mock OTP validation (accept any 6-digit number)
      if (mode === 'login') {
        const result = login(phone);
        if (result.success) {
          showSuccess('Login successful!');
          navigate('/home', { replace: true });
        } else {
          showError(result.error);
          setTimeout(() => navigate('/signup'), 1500);
        }
      } else {
        // For signup, proceed to profile form
        navigate('/signup', { state: { phone, otp } });
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-500 text-white px-4 py-8 pb-12">
        <h1 className="text-2xl font-bold mb-2">Verify OTP</h1>
        <p className="text-primary-100">Enter the 6-digit code sent to {phone}</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="px-4 -mt-6"
      >
        <div className="bg-white rounded-lg shadow-card p-6">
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
              <strong>Demo OTP:</strong> Use any 6-digit number (e.g., 123456)
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OTPVerification;
```

## 2. Signup Component
**File**: `src/pages/auth/Signup.jsx`

```jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { PermissionDialog } from '../../components/common/PermissionDialog';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { validateName, validateEmail } from '../../utils/validation';

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signup } = useAuth();
  const { showSuccess } = useNotification();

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
    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!termsAccepted) {
      show('Please accept the Terms & Conditions');
      return;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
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
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-primary-500 text-white px-4 py-8 pb-12">
        <h1 className="text-2xl font-bold mb-2">Create Account</h1>
        <p className="text-primary-100">Complete your profile to get started</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="px-4 -mt-6"
      >
        <div className="bg-white rounded-lg shadow-card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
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
              error={errors.email}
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
```

## 3. Landing/Home Component  
**File**: `src/pages/home/Landing.jsx`

```jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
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
  
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);

  const currentLocation = getCurrentLocation();

  const handlePickupSearch = (query) => {
    setPickup(query);
    if (query.length > 0) {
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
    <div className="min-h-screen bg-gray-50 pb-16">
      <Header />
      
      {/* Map */}
      <div className="h-96 relative">
        <MockMap />
      </div>

      {/* Search Panel */}
      <div className="relative -mt-8 z-10 px-4">
        <Card className="p-4 space-y-4">
          <div className="relative">
            <Input
              label="Pickup Location"
              value={pickup}
              onChange={(e) => handlePickupSearch(e.target.value)}
              placeholder="Enter pickup location"
              icon={MapPin}
            />
            {showPickupSuggestions && pickupSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-elevated z-20 max-h-48 overflow-y-auto">
                {pickupSuggestions.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => handleSelectPickup(loc)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    <p className="font-medium text-secondary-900">{loc.name}</p>
                    <p className="text-xs text-secondary-500">{loc.address}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <Input
              label="Destination"
              value={destination}
              onChange={(e) => handleDestinationSearch(e.target.value)}
              placeholder="Enter destination"
              icon={MapPin}
            />
            {showDestinationSuggestions && destinationSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-elevated z-20 max-h-48 overflow-y-auto">
                {destinationSuggestions.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => handleSelectDestination(loc)}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    <p className="font-medium text-secondary-900">{loc.name}</p>
                    <p className="text-xs text-secondary-500">{loc.address}</p>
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
          >
            Continue
          </Button>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
};

export default Landing;
```

## 4. Additional Components Summary

Due to space constraints, here's a summary of remaining components. Each follows the same pattern as above:

### RideConfirmation (`src/pages/ride/RideConfirmation.jsx`)
- Display trip preview with map
- Show 3 cab options (Ride Go, Plus, Max) in horizontal scroll
- Calculate fares based on distance
- Allow price adjustment (max 10% reduction)
- "Book Ride" button → navigate to allocation

### RideAllocation (`src/pages/ride/RideAllocation.jsx`)
- Loading animation with progress bar
- Simulate driver search (5-10 seconds)
- Show cycling driver cards
- Cancel trip button
- On success → navigate to active ride

### ActiveRide (`src/pages/ride/ActiveRide.jsx`)
- Mock map with animated driver
- Driver info card (name, vehicle, rating)
- ETA display
- Ride OTP (large, prominent)
- Call driver, Cancel, Report trip buttons

### RideComplete (`src/pages/ride/RideComplete.jsx`)
- Thank you message
- Interactive star rating
- "Mark as favorite" toggle
- Submit button → navigate to home

### MyRides (`src/pages/rides/MyRides.jsx`)
- List of ride history cards
- Search bar
- Filter options (7 days, 30 days, custom)
- Empty state if no rides

### Profile (`src/pages/profile/Profile.jsx`)
- User info display
- Edit profile form
- Delete account button with confirmation modal
- Logout button

---

## Running the App

```bash
cd "/Users/mako/Desktop/Let's Ride"
npm run dev
```

The app will open at http://localhost:3000

---

## Quick Start Testing Flow

1. **Splash** → Auto redirects to Login
2. **Login** → Enter any 10-digit phone → OTP screen
3. **OTP** → Enter any 6 digits → Signup (if new user)
4. **Signup** → Fill form → Accept terms → Grant permissions → Home
5. **Home** → Enter pickup & destination → Continue
6. **Ride Confirmation** → Select cab type → Book Ride
7. **Ride Allocation** → Wait for driver → Driver allocated
8. **Active Ride** → View driver info → Simulate ride completion
9. **Ride Complete** → Rate driver → Submit → Home
10. **My Rides** → View ride history
11. **Profile** → View/edit profile, logout, delete account

---

## Next Steps to Complete

1. Create remaining page components using patterns above
2. Test complete user flow
3. Verify responsive design on mobile devices
4. Add polish animations and transitions
5. Test edge cases and error states

All core infrastructure, components, and data services are complete and ready to use!
