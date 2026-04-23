export const mockDrivers = [
  { 
    id: 1, 
    name: 'John Smith', 
    vehicle: 'Toyota Camry 2022', 
    plate: 'ABC-1234', 
    color: 'Silver',
    rating: 4.8,
    avatar: null,
    phone: '+1-555-0101'
  },
  { 
    id: 2, 
    name: 'Sarah Johnson', 
    vehicle: 'Honda Civic 2021', 
    plate: 'XYZ-5678', 
    color: 'Blue',
    rating: 4.9,
    avatar: null,
    phone: '+1-555-0102'
  },
  { 
    id: 3, 
    name: 'Michael Chen', 
    vehicle: 'Tesla Model 3 2023', 
    plate: 'EV-9012', 
    color: 'White',
    rating: 5.0,
    avatar: null,
    phone: '+1-555-0103'
  },
  { 
    id: 4, 
    name: 'Emily Davis', 
    vehicle: 'Ford Explorer 2022', 
    plate: 'SUV-3456', 
    color: 'Black',
    rating: 4.7,
    avatar: null,
    phone: '+1-555-0104'
  },
  { 
    id: 5, 
    name: 'David Martinez', 
    vehicle: 'Chevrolet Spark 2020', 
    plate: 'ECO-7890', 
    color: 'Red',
    rating: 4.6,
    avatar: null,
    phone: '+1-555-0105'
  },
  { 
    id: 6, 
    name: 'Jessica Lee', 
    vehicle: 'Hyundai Sonata 2023', 
    plate: 'HYU-2345', 
    color: 'Gray',
    rating: 4.8,
    avatar: null,
    phone: '+1-555-0106'
  },
  { 
    id: 7, 
    name: 'Robert Taylor', 
    vehicle: 'BMW X5 2022', 
    plate: 'LUX-6789', 
    color: 'Navy Blue',
    rating: 4.9,
    avatar: null,
    phone: '+1-555-0107'
  },
  { 
    id: 8, 
    name: 'Amanda Wilson', 
    vehicle: 'Nissan Leaf 2021', 
    plate: 'GRN-0123', 
    color: 'Pearl White',
    rating: 4.7,
    avatar: null,
    phone: '+1-555-0108'
  },
  { 
    id: 9, 
    name: 'James Brown', 
    vehicle: 'Kia Sorento 2023', 
    plate: 'KIA-4567', 
    color: 'Dark Green',
    rating: 4.8,
    avatar: null,
    phone: '+1-555-0109'
  },
  { 
    id: 10, 
    name: 'Maria Garcia', 
    vehicle: 'Mazda CX-5 2022', 
    plate: 'MZD-8901', 
    color: 'Soul Red',
    rating: 4.9,
    avatar: null,
    phone: '+1-555-0110'
  },
];

export const getRandomDriver = () => {
  const randomIndex = Math.floor(Math.random() * mockDrivers.length);
  return mockDrivers[randomIndex];
};
