import React, { useState } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { MapPin } from 'lucide-react';

export const PermissionDialog = ({ isOpen, onGrant, onDeny }) => {
  const [permissionType, setPermissionType] = useState(null);

  const handleAllowAlways = () => {
    onGrant('always');
  };

  const handleAllowWhileUsing = () => {
    onGrant('while_using');
  };

  const handleDeny = () => {
    onDeny();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleDeny} title="Location Permission" position="center">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 glass rounded-full mb-4 border border-white/10">
          <MapPin size={32} className="text-primary-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">
          Allow Location Access?
        </h3>
        <p className="text-white/40 font-medium">
          We need your location to provide accurate pickup and drop-off points for your rides.
        </p>
      </div>

      <div className="space-y-3">
        <Button
          variant="primary"
          size="full"
          onClick={handleAllowAlways}
        >
          Allow All The Time
        </Button>
        
        <Button
          variant="outline"
          size="full"
          onClick={handleAllowWhileUsing}
        >
          Allow While Using App
        </Button>
        
        <Button
          variant="secondary"
          size="full"
          onClick={handleDeny}
        >
          Deny
        </Button>
      </div>

      <p className="mt-4 text-xs text-white/30 text-center font-medium">
        You can change this anytime in your device settings.
      </p>
    </Modal>
  );
};
