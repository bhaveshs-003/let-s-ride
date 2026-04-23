export const cabTypes = [
  { 
    id: 'rideGo', 
    name: 'Ride Go', 
    type: 'Hatchback', 
    base: 6, 
    perMile: 2, 
    capacity: 4, 
    luggage: 2,
    icon: 'car',
    image: '/hatchback_3d.png'
  },
  { 
    id: 'ridePlus', 
    name: 'Ride Plus', 
    type: 'Sedan', 
    base: 7, 
    perMile: 2.5, 
    capacity: 4, 
    luggage: 3,
    icon: 'car',
    image: '/sedan_3d.png'
  },
  { 
    id: 'rideMax', 
    name: 'Ride Max', 
    type: 'SUV', 
    base: 9, 
    perMile: 2.75, 
    capacity: 6, 
    luggage: 4,
    icon: 'truck',
    image: '/suv_3d.png'
  }
];

export const calculateFare = (cabId, miles) => {
  const cab = cabTypes.find(c => c.id === cabId);
  if (!cab) return 0;
  return cab.base + (cab.perMile * miles);
};

export const getMinimumPrice = (suggestedPrice) => {
  return suggestedPrice * 0.9; // 10% reduction max
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
