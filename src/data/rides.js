export const generateMockRides = () => {
  const now = new Date();
  return [
    {
      id: 'ride_001',
      pickup: { name: 'Times Square', address: 'Midtown Manhattan, NY', lat: 40.7580, lng: -73.9855 },
      destination: { name: 'JFK Airport', address: 'Queens, NY', lat: 40.6413, lng: -73.7781 },
      driver: {
        name: 'John Smith',
        vehicle: 'Toyota Camry 2022',
        plate: 'ABC-1234',
        color: 'Silver',
        rating: 4.8
      },
      cabType: 'ridePlus',
      fare: 42.50,
      distance: 18.5,
      date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      status: 'completed',
      rating: 5
    },
    {
      id: 'ride_002',
      pickup: { name: 'Central Park', address: 'Manhattan, NY', lat: 40.7829, lng: -73.9654 },
      destination: { name: 'Brooklyn Bridge', address: 'Brooklyn, NY', lat: 40.7061, lng: -73.9969 },
      driver: {
        name: 'Sarah Johnson',
        vehicle: 'Honda Civic 2021',
        plate: 'XYZ-5678',
        color: 'Blue',
        rating: 4.9
      },
      cabType: 'rideGo',
      fare: 18.75,
      distance: 6.2,
      date: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      status: 'completed',
      rating: 4
    },
    {
      id: 'ride_003',
      pickup: { name: 'Empire State Building', address: '350 5th Ave, NY', lat: 40.7484, lng: -73.9857 },
      destination: { name: 'Statue of Liberty', address: 'Liberty Island, NY', lat: 40.6892, lng: -74.0445 },
      driver: {
        name: 'Michael Chen',
        vehicle: 'Tesla Model 3 2023',
        plate: 'EV-9012',
        color: 'White',
        rating: 5.0
      },
      cabType: 'rideMax',
      fare: 28.90,
      distance: 9.8,
      date: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
      status: 'completed',
      rating: 5
    },
    {
      id: 'ride_004',
      pickup: { name: 'Wall Street', address: 'Financial District, NY', lat: 40.7074, lng: -74.0113 },
      destination: { name: 'Yankee Stadium', address: '1 E 161st St, Bronx, NY', lat: 40.8296, lng: -73.9262 },
      driver: {
        name: 'Emily Davis',
        vehicle: 'Ford Explorer 2022',
        plate: 'SUV-3456',
        color: 'Black',
        rating: 4.7
      },
      cabType: 'rideMax',
      fare: 35.20,
      distance: 12.4,
      date: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days ago
      status: 'completed',
      rating: 4
    },
    {
      id: 'ride_005',
      pickup: { name: 'SoHo', address: 'South Houston St, NY', lat: 40.7233, lng: -73.9985 },
      destination: { name: 'Harlem', address: 'Upper Manhattan, NY', lat: 40.8116, lng: -73.9465 },
      driver: {
        name: 'David Martinez',
        vehicle: 'Chevrolet Spark 2020',
        plate: 'ECO-7890',
        color: 'Red',
        rating: 4.6
      },
      cabType: 'rideGo',
      fare: 22.40,
      distance: 8.2,
      date: new Date(now.getTime() - 20 * 24 * 60 * 60 * 1000).toISOString(), // 20 days ago
      status: 'completed',
      rating: 5
    }
  ];
};

export const filterRidesByDate = (rides, filter) => {
  const now = new Date();
  
  switch (filter) {
    case '7days':
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return rides.filter(ride => new Date(ride.date) >= sevenDaysAgo);
    
    case '30days':
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      return rides.filter(ride => new Date(ride.date) >= thirtyDaysAgo);
    
    case 'custom':
      return rides; // Will be handled by date picker
    
    default:
      return rides;
  }
};

export const searchRides = (rides, query) => {
  if (!query) return rides;
  const lowercaseQuery = query.toLowerCase();
  
  return rides.filter(ride => 
    ride.pickup.name.toLowerCase().includes(lowercaseQuery) ||
    ride.destination.name.toLowerCase().includes(lowercaseQuery) ||
    ride.driver.name.toLowerCase().includes(lowercaseQuery) ||
    ride.driver.vehicle.toLowerCase().includes(lowercaseQuery)
  );
};
