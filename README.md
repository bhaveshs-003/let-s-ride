# 🚗 Let's Ride - Mobile Ride-Hailing POC

A fully functional, mobile-first frontend-only Proof of Concept (POC) for a rider ride-hailing application built with React, Vite, and Tailwind CSS.

## 📱 Live Demo

The app is currently running at: **http://localhost:3000**

Click the preview button in your tool panel to view the application.

## ✨ Features

### Authentication Flow
- ✅ Splash screen with smooth animations
- ✅ Phone number login with OTP verification
- ✅ Complete signup flow with profile creation
- ✅ Terms & Conditions modal
- ✅ Device permission simulation
- ✅ Session persistence with localStorage

### Ride Booking
- ✅ Interactive home screen with mock map
- ✅ Location search with autocomplete suggestions
- ✅ Pickup & destination selection
- ✅ Three cab types: Ride Go, Ride Plus, Ride Max
- ✅ Dynamic pricing calculation
- ✅ Fare adjustment (max 10% reduction)

### Ride Lifecycle
- ✅ Driver allocation simulation (5-second animation)
- ✅ Progress bar during search
- ✅ Driver negotiation UI
- ✅ Active ride screen with:
  - Mock real-time driver movement
  - Driver information card
  - Prominent ride OTP display
  - Call driver, cancel, and report actions
- ✅ Ride completion with star rating
- ✅ Favorite driver toggle

### My Rides
- ✅ Complete ride history
- ✅ Search functionality
- ✅ Date filters (7 days, 30 days, custom)
- ✅ Detailed ride cards with ratings

### Profile Management
- ✅ View and edit profile information
- ✅ Display ride OTP
- ✅ Logout functionality
- ✅ Delete account with confirmation modal

### UI/UX
- ✅ Mobile-first responsive design (360px-768px)
- ✅ Reusable component library
- ✅ Smooth animations with Framer Motion
- ✅ Toast/Snackbar notifications
- ✅ Loading states and skeleton loaders
- ✅ Error states and empty states
- ✅ Accessible touch targets (44x44px minimum)
- ✅ Brand color system
- ✅ 8px grid spacing system

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context + localStorage

## 📁 Project Structure

```
/Users/mako/Desktop/Let's Ride/
├── public/
│   ├── logo.svg                    # Brand logo
│   └── mock-map-bg.svg             # Mock map background
├── src/
│   ├── components/
│   │   ├── common/                 # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── BottomNav.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── RatingStars.jsx
│   │   │   ├── Toggle.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   └── PermissionDialog.jsx
│   │   └── map/
│   │       └── MockMap.jsx         # Mock map visualization
│   ├── context/                    # React Context providers
│   │   ├── AuthContext.jsx         # Authentication state
│   │   ├── RideContext.jsx         # Ride lifecycle state
│   │   └── NotificationContext.jsx # Toast notifications
│   ├── data/                       # Mock data services
│   │   ├── locations.js            # Location data & search
│   │   ├── drivers.js              # Driver profiles
│   │   ├── rides.js                # Ride history
│   │   └── pricing.js              # Pricing calculations
│   ├── hooks/                      # Custom React hooks
│   │   └── useLocalStorage.js      # localStorage hook
│   ├── pages/                      # Screen components
│   │   ├── Splash.jsx
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── OTPVerification.jsx
│   │   ├── home/
│   │   │   └── Landing.jsx
│   │   ├── ride/
│   │   │   ├── RideConfirmation.jsx
│   │   │   ├── RideAllocation.jsx
│   │   │   ├── ActiveRide.jsx
│   │   │   └── RideComplete.jsx
│   │   ├── rides/
│   │   │   └── MyRides.jsx
│   │   └── profile/
│   │       └── Profile.jsx
│   ├── utils/                      # Helper functions
│   │   ├── validation.js           # Input validation
│   │   └── formatters.js           # Date/time formatters
│   ├── styles/
│   │   └── globals.css             # Global styles
│   ├── App.jsx                     # Main app component
│   └── main.jsx                    # Entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js v20.12+ 
- npm or yarn

### Installation

```bash
cd "/Users/mako/Desktop/Let's Ride"
npm install
```

### Development

```bash
npm run dev
```

The app will open at http://localhost:3000

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design System

### Brand Colors
- **Primary**: Blue (#3b82f6) - Main actions, branding
- **Secondary**: Slate (#64748b) - Text, borders
- **Accent**: Amber (#f59e0b) - Ratings, highlights
- **Success**: Green (#22c55e) - Positive states
- **Error**: Red (#ef4444) - Errors, warnings

### Typography
- xs: 0.75rem (12px)
- sm: 0.875rem (14px)
- base: 1rem (16px)
- lg: 1.125rem (18px)
- xl: 1.25rem (20px)
- 2xl: 1.5rem (24px)
- 3xl: 1.875rem (30px)

### Spacing
8px grid system: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64...

### Border Radius
- sm: 8px
- md: 12px
- lg: 16px
- xl: 24px

## 🧪 Testing the Complete Flow

### Quick Start Guide

1. **Splash Screen** (2 seconds)
   - Automatically redirects to login

2. **Login**
   - Enter any 10-digit phone number (e.g., 1234567890)
   - Click "Continue"

3. **OTP Verification**
   - Enter any 6-digit number (e.g., 123456)
   - Click "Verify"
   - If new number → redirected to signup

4. **Signup** (for new users)
   - Fill in: First Name, Last Name, Email (optional)
   - Accept Terms & Conditions
   - Click "Create Account"
   - Grant location permission (choose any option)

5. **Home/Landing**
   - Pickup is auto-filled with "Current Location"
   - Enter destination (e.g., "Central Park")
   - Select from suggestions
   - Click "Find Rides"

6. **Ride Confirmation**
   - View trip preview on map
   - Select cab type:
     - Ride Go (Hatchback): $6 + $2/mile
     - Ride Plus (Sedan): $7 + $2.5/mile
     - Ride Max (SUV): $9 + $2.75/mile
   - Optionally adjust fare (max 10% reduction)
   - Click "Book Ride"

7. **Ride Allocation**
   - Watch 5-second driver search animation
   - View allocated driver details
   - Accept or decline negotiated fare
   - Click "Accept & Start Ride"

8. **Active Ride**
   - View driver movement on map
   - See prominent ride OTP
   - View driver information
   - Options: Call driver, Report issue, Cancel, Complete ride
   - Click "Complete Ride"

9. **Ride Complete**
   - Rate driver (1-5 stars)
   - Toggle "Mark as Favorite"
   - Click "Submit Rating"
   - View thank you screen
   - Return to home

10. **My Rides**
    - View complete ride history
    - Search by driver, location, vehicle
    - Filter by date range

11. **Profile**
    - View/edit profile information
    - See your ride OTP
    - Logout or delete account

## 📊 Mock Data

The app includes comprehensive mock data:
- **20+ locations** in New York City
- **10 driver profiles** with vehicles
- **5 pre-loaded rides** in history
- **Dynamic pricing** based on distance

## 🔐 State Management

### localStorage Keys
- `rider_user` - User profile and authentication
- `rider_rides` - Ride history
- `rider_auth` - Authentication token (mock)
- `rider_prefs` - User preferences

### Context Providers
- **AuthContext** - User authentication state
- **RideContext** - Current ride and lifecycle
- **NotificationContext** - Toast notifications

## 🎯 Key Features Implementation

### Pricing Logic
```javascript
Ride Go:   $6 base + $2.00/mile
Ride Plus: $7 base + $2.50/mile
Ride Max:  $9 base + $2.75/mile

Minimum price = Suggested price × 0.9 (10% reduction max)
```

### Distance Calculation
Uses Haversine formula for realistic distance calculations between coordinates.

### Driver Allocation
Simulated 5-second search with progress animation and random driver assignment.

## 🚧 Constraints (As Specified)

- ✅ No backend/API integration
- ✅ No real maps (static/mock SVG map UI)
- ✅ No real OTP or telephony integration
- ✅ All data simulated with mock services

## 📱 Responsive Design

Tested breakpoints:
- Mobile: 360px, 375px, 414px
- Tablet: 768px
- Desktop: 1024px (centered, max-width 512px)

## ♿ Accessibility

- Touch targets minimum 44x44px
- WCAG AA color contrast ratios
- Readable font sizes (min 14px body)
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states for all interactive elements

## 🎨 Animations

- Screen transitions (Framer Motion)
- Map pin bouncing
- Driver movement simulation
- Progress bar animation
- Modal slide-up/down
- Toast notifications
- Button press feedback
- Skeleton loading states

## 📝 Notes

- This is a **frontend-only POC** for demonstration purposes
- All data is **mock/simulated**
- Perfect for **UX testing** and **design validation**
- Easily extensible for **backend integration**

## 🔮 Future Enhancements

Potential additions for production:
- Real backend API integration
- Google Maps or Mapbox integration
- Real OTP via SMS (Twilio, etc.)
- Push notifications
- Payment gateway integration
- Real-time driver tracking with WebSockets
- User reviews and ratings system
- Promo codes and discounts
- Multiple language support

## 📄 License

This project is created as a Proof of Concept (POC) for demonstration purposes.

## 👨‍💻 Developer

Built with ❤️ using React, Vite, and Tailwind CSS

---

**Enjoy exploring the Let's Ride POC!** 🚀
# let-s-ride
