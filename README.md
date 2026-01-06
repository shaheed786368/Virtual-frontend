# AkkoRent - Rental Platform

A modern, responsive rental platform built with React.js and Tailwind CSS. AkkoRent allows users to browse and rent various items including apartments, houses, cars, and bikes.

## 🚀 Features

### Customer Features
- **Multi-category Rentals**: 9 categories including House, Bike, Camera, Car, Electronics, Furniture, Sports Equipment, Event & Party, and Miscellaneous
- **User Authentication**: Login and Signup pages with form validation
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Animations**: Interactive hover effects and transitions
- **Customer Reviews**: Rotating customer testimonials
- **Category Navigation**: Easy browsing with category icons
- **Product Cards**: Detailed product information with image sliders

### Seller Features
- **Multi-step Product Listing**: 6-step guided product addition workflow
- **Dynamic Category Fields**: Category-specific fields auto-populate based on API
- **Cloudinary Integration**: Secure image upload with signature-based authentication
- **Real-time Validation**: Step-by-step form validation with error handling
- **Live Preview**: Review all details before final submission
- **Seller Dashboard**: Dedicated seller interface with authentication

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js 19.1.1
- **Styling**: Tailwind CSS 3.4.17
- **Routing**: React Router DOM 7.9.3
- **Icons**: SVG icons and custom components
- **Build Tool**: Create React App

### Backend Integration
- **API**: Flask REST API (Python)
- **Database**: MongoDB
- **Image Storage**: Cloudinary
- **API Port**: http://localhost:5000

## 📁 Project Structure

```
AkkoRentDev-project/
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── navbar.js          # Navigation bar component
│   │   │   │   ├── footer.js          # Footer component
│   │   │   │   ├── productCard.js     # Product display cards
│   │   │   │   ├── customerCard.js    # Customer testimonials
│   │   │   │   ├── categoryicon.js    # Category navigation
│   │   │   │   ├── offerSlider.js     # Promotional slider
│   │   │   │   └── Toast.js           # Toast notifications
│   │   │   └── seller/
│   │   │       ├── addProduct.js      # Multi-step product creation
│   │   │       ├── sellerNavbar.js    # Seller navigation
│   │   │       ├── sellerNumber.js    # Phone number management
│   │   │       └── steps/
│   │   │           ├── AddProductStep1.js   # Basic info & images
│   │   │           ├── AddProductStep2.js   # Rental details
│   │   │           ├── AddProductStep3.js   # Dynamic item details
│   │   │           ├── AddProductStep4.js   # Location & delivery
│   │   │           ├── AddProductStep5.js   # Contact & terms
│   │   │           └── AddProductPreview.js # Final preview
│   │   ├── pages/
│   │   │   ├── index.js              # Homepage
│   │   │   ├── about.js              # About page
│   │   │   ├── contact.js            # Contact page
│   │   │   ├── products.js           # Products listing
│   │   │   ├── login.js              # Login page
│   │   │   ├── signup.js             # Registration page
│   │   │   ├── cart.js               # Shopping cart
│   │   │   └── seller/
│   │   │       ├── index.js          # Seller dashboard
│   │   │       └── auth/
│   │   │           ├── sellerLogin.js
│   │   │           ├── sellerSignup.js
│   │   │           ├── sellerForgotPassword.js
│   │   │           └── components/   # Auth form components
│   │   ├── utils/
│   │   │   ├── caseConverter.js      # Snake/camel case conversion
│   │   │   └── productData.js        # Product data utilities
│   │   ├── App.js                    # Main app component
│   │   ├── App.css                   # Global styles
│   │   └── index.js                  # Entry point
│   ├── package.json
│   ├── tailwind.config.js            # Tailwind configuration
│   └── postcss.config.js             # PostCSS configuration
├── AkkoRent_backend/                 # Python Flask backend
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Python 3.8+ (for backend)
- MongoDB (for database)
- Cloudinary account (for image storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AkkoRentDev-project
   ```

2. **Backend Setup**
   ```bash
   cd AkkoRent_backend
   pipenv install
   pipenv shell
   python app.py
   # Backend runs on http://localhost:5000
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   # Frontend runs on http://localhost:3000
   ```

4. **Environment Variables** (Backend)
   - Configure MongoDB URI in `configs/config.py`
   - Set Cloudinary credentials for image uploads

### Build for Production

```bash
npm run build
```

## 📦 Dependencies

### Core Dependencies
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.3",
  "react-scripts": "5.0.1",
  "web-vitals": "^2.1.4"
}
```

### Dev Dependencies
```json
{
  "tailwindcss": "^3.4.17",
  "postcss": "^8.5.6",
  "autoprefixer": "^10.4.21"
}
```

### Testing Libraries
```json
{
  "@testing-library/react": "^16.3.0",
  "@testing-library/jest-dom": "^6.8.0",
  "@testing-library/dom": "^10.4.1",
  "@testing-library/user-event": "^13.5.0"
}
```

## 📄 Main Files Overview

### 🎯 Core Application Files

| File | Purpose |
|------|---------|
| `App.js` | Main application component with routing setup |
| `index.js` | Application entry point and React DOM rendering |

### 🏠 Page Components

| File | Description |
|------|-------------|
| `pages/index.js` | **Homepage** - Main landing page with product showcase, categories, and customer reviews |
| `pages/about.js` | **About Page** - Company information, values, and features with modern design |
| `pages/contact.js` | **Contact Page** - Contact form and company information with smooth UI |
| `pages/login.js` | **Login Page** - User authentication with form validation and social login options |
| `pages/signup.js` | **Signup Page** - User registration with comprehensive form validation |
| `pages/products.js` | **Products Page** - Product listing and browsing |
| `pages/cart.js` | **Cart Page** - Shopping cart functionality |
| `pages/seller/index.js` | **Seller Dashboard** - Seller interface for managing products |
| `pages/seller/auth/*` | **Seller Authentication** - Login, signup, and password recovery flows |

### 🧩 Reusable Components

| Component | Functionality |
|-----------|---------------|
| `navbar.js` | **Navigation Bar** - Site navigation with responsive design |
| `footer.js` | **Footer** - Site footer with links and information |
| `productCard.js` | **Product Cards** - Display rental items with image sliders, hover animations, and booking functionality |
| `customerCard.js` | **Customer Reviews** - Rotating testimonials with smooth transitions (3 cards, 6 reviews total) |
| `categoryicon.js` | **Category Navigation** - Category selection with icons |
| `offerSlider.js` | **Promotional Slider** - Special offers and promotions |
| `Toast.js` | **Toast Notifications** - Success/error message display |
| `seller/addProduct.js` | **Add Product Wizard** - 6-step product creation with Cloudinary integration |
| `seller/steps/*` | **Step Components** - Individual steps for product creation workflow |

### 🎨 Styling & Configuration

| File | Purpose |
|------|---------|
| `tailwind.config.js` | Tailwind CSS configuration and customization |
| `postcss.config.js` | PostCSS configuration for CSS processing |
| `App.css` | Global styles and custom CSS |

## 🎨 Key Features Breakdown

### Dynamic Category System
- **API-Driven Fields**: Category selection triggers API call to fetch relevant fields
- **9 Categories**: House, Bike, Camera, Car, Electronics, Furniture, Sports Equipment, Event & Party, Miscellaneous
- **Smart Subcategories**: Auto-populated based on selected category
- **5 Field Types**: Text, Number, Select (dropdown), Boolean (checkbox), List (multi-line)
- **Validation**: Required fields enforced with real-time error messages
- **Endpoint**: `GET /api/items/categories?category={categoryName}`

### Product Addition Workflow
1. **Step 1**: Basic info (title, description, category, subcategory) + image upload (max 4)
2. **Step 2**: Rental details (pricing, currency, rental periods, security deposit)
3. **Step 3**: Dynamic item details (category-specific fields from API)
4. **Step 4**: Location & delivery options (address, pickup/delivery settings)
5. **Step 5**: Contact info & terms (contact details, usage restrictions, policies)
6. **Step 6**: Preview & submit (review all data before final submission)

### Product Cards
- **Image Sliders**: Auto-sliding on hover with manual navigation
- **Hover Effects**: Smooth scaling and image zoom animations
- **Multiple Categories**: Apartments, Houses, Cars, Bikes
- **Interactive Elements**: Favorite buttons, booking buttons, rating displays

### Customer Reviews
- **Auto-rotation**: Changes every 5 seconds between sets
- **Smooth Transitions**: Fade in/out effects with staggered animations
- **Interactive Indicators**: Manual navigation dots
- **6 Total Reviews**: Displayed in sets of 3 cards

### Authentication
- **Login Page**: Email/password with social login options
- **Signup Page**: Comprehensive registration with validation
- **Form Validation**: Real-time error checking and display
- **Password Security**: Show/hide toggles and strength requirements

### Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Tailwind CSS**: Utility-first styling approach
- **Smooth Animations**: Consistent 200-300ms transitions
- **Modern UI**: Clean, professional design language

## 🧪 Available Scripts

In the frontend directory:

| Script | Command | Description |
|--------|---------|-------------|
| **Start Dev Server** | `npm start` | Runs the app in development mode at http://localhost:3000 |
| **Build for Production** | `npm build` | Builds the app for production to the `build` folder |
| **Run Tests** | `npm test` | Launches the test runner in interactive watch mode |
| **Eject** | `npm eject` | Ejects from Create React App (one-way operation) |

## 🔄 Development Status & Roadmap

### ✅ Completed Features
- ✓ Multi-step product addition workflow (6 steps)
- ✓ Dynamic category-based fields with API integration
- ✓ Cloudinary image upload with signature-based authentication
- ✓ Seller authentication flow (login, signup, forgot password with OTP)
- ✓ Customer pages (home, about, contact, products)
- ✓ Responsive design across all pages
- ✓ Toast notification system
- ✓ Product details modal with image gallery
- ✓ Phone number management for sellers
- ✓ Multi-step authentication with OTP verification
- ✓ Error boundary for graceful UI failure handling
- ✓ Scroll-to-top routing helper for SPA navigation
- ✓ Loading fallback & skeleton states for async content
- ✓ Customer support chatbot UI component
- ✓ Statistics & metrics showcase section
- ✓ Partners/brands carousel component
- ✓ Product details card with enhanced layout & interactions
- ✓ Centralized category mega menu (desktop & mobile sheet)
- ✓ Seller password recovery multi-form flow (email, OTP, reset)
- ✓ Reusable form navigation & step indicator components
- ✓ Environment-based API configuration via frontend `.env`

### 🚧 In Progress / TODO
- ⏳ Cart functionality implementation
- ⏳ Favorite/Wishlist feature
- ⏳ Product search and filtering
- ⏳ User profile management
- ⏳ Payment gateway integration (checkout & rental deposits)
- ⏳ Rating and review system
- ⏳ Real-time chat with sellers
- ⏳ OAuth integration (Google, Facebook)
- ⏳ Product editing and management for sellers
- ⏳ Advanced filtering (price range, location, availability, dynamic facets)
- ⏳ Wishlist persistence & sync

### 🔐 Frontend Environment & Configuration
- `.env` supports configurable API base (e.g. `REACT_APP_API_BASE=http://localhost:5000`).
- Category & dynamic field resolution uses `src/config/categoryMenu.js` + runtime API calls.
- Modular service layer (e.g. `authService.js`) centralizes fetch & token handling.

### 🧩 Additional Frontend Components Now Implemented
| Component | Purpose |
|-----------|---------|
| `components/common/ErrorBoundary.js` | Captures render errors and shows fallback UI |
| `components/common/LoadingFallback.js` | Displays loading state for deferred/lazy content |
| `components/common/ScrollToTop.js` | Ensures viewport reset on route change |
| `components/common/customerSupportChatbot.js` | Interactive support assistant UI |
| `components/common/statistics.js` | Highlights platform KPIs & usage metrics |
| `components/common/ourPartners.js` | Carousel / grid of partner brands |
| `components/common/productDetailsCard.js` | Rich product detail layout used in modal/view |
| `pages/seller/auth/components/*` | Multi-step seller auth & recovery forms |
| `components/common/header/*` | Desktop mega menu & mobile category sheet logic |

### 🧪 Seller Auth & Recovery Flow (Frontend)
Implemented multi-form sequence: Email submission → OTP verification → Password reset, with reusable navigation buttons, step indicators, and validation messaging.

### 🗂 Frontend Utilities (Expanded)
- Case conversion (`caseConverter.js`) used across dynamic field mapping.
- Customer support scripted data (`customerSupportData.js`).
- Demo & placeholder product dataset (`productData.js`) powering UI components before live API integration.

### 🛡 Error Handling & UX Enhancements
- Global Error Boundary prevents white screen failures.
- Loading fallback & skeleton ensure perceived performance.
- Consistent toast feedback for success & failure scenarios.
- Scroll restoration improves navigational clarity.

### 🧱 Architecture Notes (Frontend)
- Separation of concerns: Components (presentation) vs Services (API) vs Utils (pure helpers).
- Category-driven dynamic form generation enables backend schema evolution without redeploying static forms.

### 📦 Pending Optimization Targets
- Code-splitting for seller dashboard routes.
- Image transformation & lazy loading strategy (Cloudinary delivery optimization).
- Memoization of heavy lists & sliders.


## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📚 Additional Documentation

- See `DYNAMIC_CATEGORY_IMPLEMENTATION.md` for detailed info on dynamic category system

## 🎯 Project Routes

### Customer Routes
- `/` - Homepage with featured products and categories
- `/products` - Browse all available rental products
- `/about` - About the platform and team
- `/contact` - Contact form and information
- `/cart` - Shopping cart (in development)
- `/login` - Customer login
- `/signup` - Customer registration

### Seller Routes
- `/seller` - Seller dashboard
- `/seller/login` - Seller authentication
- `/seller/signup` - Seller registration (multi-step with OTP)
- `/seller/forgot-password` - Password recovery flow
- `/seller/add-phone` - Phone number management
- `/seller/listings/add` - Add new product (6-step wizard)

## ⚙️ Configuration Files

| File | Purpose |
|------|---------|
| `tailwind.config.js` | Tailwind CSS customization (content paths, theme extensions, plugins) |
| `postcss.config.js` | PostCSS configuration for Tailwind processing |
| `package.json` | Dependencies: React 19.1.1, React Router 7.9.3, Tailwind 3.4.17 |
| `.gitignore` | Git ignore rules for node_modules, build files, etc. |

## 🐛 Known Issues & Limitations

1. **Cart Functionality**: Currently in development (console logs only)
2. **Favorites**: UI ready but backend integration pending
3. **Product Search**: Basic structure present, filtering not yet implemented
4. **OAuth Login**: UI present but integration pending
5. **Sample Data**: Using `productData.js` for demo, needs real API integration
6. **Product Details Loading**: Intentional 3-second delay for demo (remove in production)

## 💡 Code Quality Features

- **Modular Components**: Reusable, well-structured React components
- **Utility Functions**: Snake/camel case converters in utils folder
- **Responsive Design**: Mobile-first with Tailwind breakpoints
- **Error Handling**: Toast notifications for user feedback
- **Form Validation**: Real-time validation with error messages
- **Loading States**: Spinner animations during API calls
- **Accessibility**: ARIA labels and semantic HTML

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 👥 Team

Developed with ❤️ by the AkkoRent development team.

---
