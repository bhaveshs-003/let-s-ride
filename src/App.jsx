import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { RideProvider } from './context/RideContext';
import { NotificationProvider } from './context/NotificationContext';
import Splash from './pages/Splash';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import OTPVerification from './pages/auth/OTPVerification';
import Landing from './pages/home/Landing';
import MyRides from './pages/rides/MyRides';
import Profile from './pages/profile/Profile';
import RideConfirmation from './pages/ride/RideConfirmation';
import RideAllocation from './pages/ride/RideAllocation';
import ActiveRide from './pages/ride/ActiveRide';
import RideComplete from './pages/ride/RideComplete';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <Splash />;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/otp" element={<OTPVerification />} />
      
      <Route 
        path="/home" 
        element={
          <ProtectedRoute>
            <Landing />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/rides" 
        element={
          <ProtectedRoute>
            <MyRides />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/ride/confirm" 
        element={
          <ProtectedRoute>
            <RideConfirmation />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ride/allocation" 
        element={
          <ProtectedRoute>
            <RideAllocation />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ride/active" 
        element={
          <ProtectedRoute>
            <ActiveRide />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/ride/complete" 
        element={
          <ProtectedRoute>
            <RideComplete />
          </ProtectedRoute>
        } 
      />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <RideProvider>
          <div className="min-h-screen bg-nebula-bg max-w-lg mx-auto relative overflow-hidden">
            <AppRoutes />
          </div>
        </RideProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;
