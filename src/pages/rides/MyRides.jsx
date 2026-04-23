import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import { Header } from '../../components/common/Header';
import { BottomNav } from '../../components/common/BottomNav';
import { Card } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useRide } from '../../context/RideContext';
import { searchRides, filterRidesByDate } from '../../data/rides';
import { formatDateTime, formatCurrency } from '../../utils/formatters';

const MyRides = () => {
  const { rideHistory } = useRide();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showFilterModal, setShowFilterModal] = useState(false);

  const filteredRides = searchRides(rideHistory, searchQuery);
  const dateFilteredRides = filterType === 'all' ? filteredRides : filterRidesByDate(filteredRides, filterType);

  return (
    <div className="min-h-screen bg-nebula-bg pb-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-primary-400/5 to-transparent"></div>
      
      <Header title="Journey Log" />

      {/* Search & Filter */}
      <div className="px-6 py-6 space-y-4 relative z-10">
        <div className="flex gap-4">
          <div className="flex-1">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rides..."
              icon={Search}
            />
          </div>
          <Button variant="outline" size="md" onClick={() => setShowFilterModal(true)} className="rounded-2xl border-white/10 glass-dark">
            <Calendar size={20} />
          </Button>
        </div>

        {/* Quick Filters */}
        <div className="flex gap-3 overflow-x-auto scrollbar-hide py-2">
          {[
            { key: 'all', label: 'All Flights' },
            { key: '7days', label: 'Recent' },
            { key: '30days', label: 'Past Month' }
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setFilterType(filter.key)}
              className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                filterType === filter.key
                  ? 'bg-primary-400 text-nebula-bg shadow-neon'
                  : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Ride List */}
      <div className="px-6 space-y-6 relative z-10 mt-2">
        {dateFilteredRides.length === 0 ? (
          <div className="glass rounded-[2rem] p-12 text-center border-white/5">
            <div className="text-5xl mb-6 grayscale opacity-30">🛸</div>
            <h3 className="text-xl font-extrabold text-white mb-2">No Records Found</h3>
            <p className="text-white/30 text-sm font-medium leading-relaxed">
              {searchQuery ? 'The archives are incomplete for this search' : 'Begin your journey to populate the logs'}
            </p>
          </div>
        ) : (
          dateFilteredRides.map((ride) => (
            <Card key={ride.id} className="p-0 border-white/5 overflow-hidden group">
              <div className="p-6 space-y-5">
                {/* Route */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-2.5 h-2.5 bg-primary-400 rounded-full shadow-neon"></div>
                    <p className="font-bold text-white tracking-tight leading-tight">{ride.pickup.name}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-2.5 h-2.5 bg-nebula-accent rounded-full shadow-neon-purple"></div>
                    <p className="font-bold text-white tracking-tight leading-tight">{ride.destination.name}</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="pt-5 border-t border-white/10 grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">Driver</span>
                    <p className="font-extrabold text-white text-sm">{ride.driver.name}</p>
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">Vehicle</span>
                    <p className="font-extrabold text-white text-sm">{ride.driver.vehicle}</p>
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">Time-Stamp</span>
                    <p className="font-extrabold text-white/60 text-xs">{formatDateTime(ride.date)}</p>
                  </div>
                  <div>
                    <span className="block text-[10px] text-white/30 font-bold uppercase tracking-widest mb-1.5">Tribute</span>
                    <p className="font-black text-primary-400 text-lg">{formatCurrency(ride.fare)}</p>
                  </div>
                </div>

                {/* Rating */}
                {ride.rating && (
                  <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                    <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Experience Rating</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-sm ${
                            star <= ride.rating ? 'text-primary-400 drop-shadow-neon' : 'text-white/10'
                          }`}
                        >
                          ✦
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Filter Modal */}
      <Modal isOpen={showFilterModal} onClose={() => setShowFilterModal(false)} title="Filter by Date">
        <div className="space-y-3">
          <Button
            variant={filterType === 'custom' ? 'primary' : 'outline'}
            size="full"
            onClick={() => {
              setFilterType('custom');
              setShowFilterModal(false);
            }}
          >
            Custom Date Range
          </Button>
          <p className="text-xs text-secondary-500 text-center">
            Date picker will be implemented here
          </p>
        </div>
      </Modal>

      <BottomNav />
    </div>
  );
};

export default MyRides;
