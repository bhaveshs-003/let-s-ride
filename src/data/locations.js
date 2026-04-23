export const mockLocations = [
  { id: 1, name: 'Central Park', address: 'Manhattan, NY', lat: 40.7829, lng: -73.9654 },
  { id: 2, name: 'Times Square', address: 'Midtown Manhattan, NY', lat: 40.7580, lng: -73.9855 },
  { id: 3, name: 'Empire State Building', address: '350 5th Ave, NY', lat: 40.7484, lng: -73.9857 },
  { id: 4, name: 'Brooklyn Bridge', address: 'Brooklyn, NY', lat: 40.7061, lng: -73.9969 },
  { id: 5, name: 'JFK Airport', address: 'Queens, NY', lat: 40.6413, lng: -73.7781 },
  { id: 6, name: 'LaGuardia Airport', address: 'Queens, NY', lat: 40.7769, lng: -73.8740 },
  { id: 7, name: 'Grand Central Terminal', address: '89 E 42nd St, NY', lat: 40.7527, lng: -73.9772 },
  { id: 8, name: 'Statue of Liberty', address: 'Liberty Island, NY', lat: 40.6892, lng: -74.0445 },
  { id: 9, name: 'Wall Street', address: 'Financial District, NY', lat: 40.7074, lng: -74.0113 },
  { id: 10, name: 'Madison Square Garden', address: '4 Pennsylvania Plaza, NY', lat: 40.7505, lng: -73.9934 },
  { id: 11, name: 'Yankee Stadium', address: '1 E 161st St, Bronx, NY', lat: 40.8296, lng: -73.9262 },
  { id: 12, name: 'Coney Island', address: 'Brooklyn, NY', lat: 40.5755, lng: -73.9707 },
  { id: 13, name: 'Rockefeller Center', address: '45 Rockefeller Plaza, NY', lat: 40.7587, lng: -73.9787 },
  { id: 14, name: 'One World Trade Center', address: '285 Fulton St, NY', lat: 40.7127, lng: -74.0134 },
  { id: 15, name: 'Metropolitan Museum of Art', address: '1000 5th Ave, NY', lat: 40.7794, lng: -73.9632 },
  { id: 16, name: 'High Line', address: 'Chelsea, Manhattan, NY', lat: 40.7480, lng: -74.0048 },
  { id: 17, name: 'SoHo', address: 'South Houston St, NY', lat: 40.7233, lng: -73.9985 },
  { id: 18, name: 'Chinatown', address: 'Manhattan, NY', lat: 40.7158, lng: -73.9970 },
  { id: 19, name: 'Greenwich Village', address: 'Manhattan, NY', lat: 40.7336, lng: -74.0027 },
  { id: 20, name: 'Harlem', address: 'Upper Manhattan, NY', lat: 40.8116, lng: -73.9465 },
];

export const searchLocations = (query) => {
  if (!query) return [];
  const lowercaseQuery = query.toLowerCase();
  return mockLocations.filter(
    loc => 
      loc.name.toLowerCase().includes(lowercaseQuery) ||
      loc.address.toLowerCase().includes(lowercaseQuery)
  ).slice(0, 5);
};

export const getCurrentLocation = () => ({
  id: 0,
  name: 'Current Location',
  address: 'Auto-detected position',
  lat: 40.7580,
  lng: -73.9855,
});

export const calculateDistance = (loc1, loc2) => {
  // Simple mock distance calculation (in miles)
  const R = 3959; // Earth's radius in miles
  const dLat = (loc2.lat - loc1.lat) * Math.PI / 180;
  const dLng = (loc2.lng - loc1.lng) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(loc1.lat * Math.PI / 180) * Math.cos(loc2.lat * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  return Math.max(distance, 1); // Minimum 1 mile
};
