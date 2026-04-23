import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Trash2, Edit2 } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { BottomNav } from '../../components/common/BottomNav';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const { showSuccess, showError } = useNotification();

  const [editing, setEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
  });

  const handleSave = () => {
    updateUser(formData);
    setEditing(false);
    showSuccess('Profile updated!');
  };

  const handleLogout = () => {
    logout();
    showSuccess('Logged out successfully');
    navigate('/login', { replace: true });
  };

  const handleDeleteAccount = () => {
    localStorage.clear();
    showSuccess('Account deleted');
    navigate('/login', { replace: true });
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-nebula-bg pb-24 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary-400/5 blur-[120px] rounded-full"></div>
      
      <Header title="My Profile" />

      <div className="px-6 py-8 space-y-6 relative z-10">
        {/* Profile Header */}
        <div className="glass rounded-[2.5rem] p-8 border-white/5 shadow-neon/5">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-primary-400 blur-2xl opacity-20 transform scale-125"></div>
              <div className="w-28 h-28 glass rounded-full flex items-center justify-center border border-white/20 relative z-10 overflow-hidden">
                <User size={56} className="text-primary-400" />
              </div>
            </div>
            
            <h2 className="text-3xl font-black text-white mb-2 tracking-tight">
              {user.firstName} {user.lastName}
            </h2>
            <div className="flex flex-col gap-1">
              <p className="text-white/40 font-medium tracking-wide uppercase text-[10px]">{user.email || 'NO EMAIL LINKED'}</p>
              <p className="text-primary-400 font-bold text-sm">{user.phone}</p>
            </div>
          </div>

          {!editing && (
            <Button variant="outline" size="full" onClick={() => setEditing(true)} className="mt-8 py-4 rounded-2xl border-white/10 text-white/70">
              <Edit2 size={18} />
              Edit Profile
            </Button>
          )}
        </div>

        {/* Edit Form */}
        {editing && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="glass rounded-[2rem] p-8 border-white/5 space-y-6"
          >
            <h3 className="font-extrabold text-white text-xl">Profile Details</h3>
            
            <div className="space-y-4">
              <Input
                label="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
              <Input
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="flex gap-4 pt-2">
              <Button variant="primary" size="full" onClick={handleSave} className="py-4 rounded-2xl shadow-neon">
                Save
              </Button>
              <Button variant="secondary" size="full" onClick={() => setEditing(false)} className="py-4 rounded-2xl">
                Cancel
              </Button>
            </div>
          </motion.div>
        )}

        {/* Ride OTP - Premium Visual */}
        {user.rideOTP && (
          <div className="glass-dark rounded-[2rem] p-8 border border-primary-400/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-400/10 blur-3xl rounded-full transform translate-x-16 -translate-y-16"></div>
            <h3 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4 text-center">Active Verification Code</h3>
            <div className="flex justify-center gap-4">
              {user.rideOTP.split('').map((char, i) => (
                <div key={i} className="w-12 h-16 glass rounded-xl flex items-center justify-center text-3xl font-black text-primary-400 border border-white/10 pointer-events-none">
                  {char}
                </div>
              ))}
            </div>
            <p className="text-[10px] text-white/20 text-center mt-4 font-medium italic">
              Share this code with your driver to start the ride
            </p>
          </div>
        )}

        {/* Account Actions */}
        <div className="space-y-4 pt-4">
          <Button variant="outline" size="full" onClick={handleLogout} className="py-5 rounded-2xl border-white/5 bg-white/5 text-white/60 hover:bg-white/10">
            <LogOut size={20} />
            Log Out
          </Button>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="w-full py-4 text-error-400/50 hover:text-error-400 transition-colors text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <Trash2 size={14} />
            Delete Account
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Account">
        <div className="space-y-4">
          <div className="p-4 bg-error-50 border border-error-200 rounded-lg">
            <p className="text-sm text-error-900 font-semibold mb-2">⚠️ Warning</p>
            <p className="text-sm text-error-800">
              This action is <strong>irreversible</strong>. All your data, including ride history and preferences, will be permanently deleted.
            </p>
          </div>

          <p className="text-sm text-secondary-700">
            Are you absolutely sure you want to proceed?
          </p>

          <div className="space-y-3 pt-4">
            <Button variant="danger" size="full" onClick={handleDeleteAccount}>
              Yes, Delete My Account
            </Button>
            <Button variant="secondary" size="full" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      <BottomNav />
    </div>
  );
};

export default Profile;
