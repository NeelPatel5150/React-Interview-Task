# Authentication-Based E-Commerce Dashboard

A production-ready, fully responsive e-commerce dashboard application built with React, featuring authentication, session management, and shopping cart functionality.

## 🚀 Features

### Authentication System
- **User Registration** with validation
- **Login/Logout** functionality
- **Session Management** with 5-minute auto-expiry
- **Protected Routes** - unauthorized users cannot access dashboard
- **Session Timer** displayed in navbar
- **Persist login** on page refresh
- Duplicate email prevention

### E-Commerce Features
- **Product Listing** from Fake Store API
- **Search & Filter** products
- **Shopping Cart Management**
  - Add to cart
  - Increase/Decrease quantity
  - Remove items
  - Cart persistence in localStorage
  - Real-time cart total calculation
- **User Profile Management**
  - Edit name, email, password
  - Update stored user data

### UI/UX
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Clean and modern design with Tailwind CSS
- ✅ Loading states and spinners
- ✅ Error handling
- ✅ Empty states
- ✅ Form validation with error messages
- ✅ Collapsible sidebar on mobile
- ✅ Session countdown timer with color coding

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation with session timer
│   └── Sidebar.jsx         # Collapsible sidebar navigation
├── context/
│   ├── AuthContext.jsx     # Authentication state management
│   └── CartContext.jsx     # Shopping cart state management
├── hooks/
│   ├── useAuth.js          # Custom hook for auth
│   └── useCart.js          # Custom hook for cart
├── layouts/
│   └── DashboardLayout.jsx # Main dashboard layout
├── pages/
│   ├── Login.jsx           # Login page
│   ├── Register.jsx        # Registration page
│   ├── Dashboard.jsx       # Dashboard home
│   ├── Products.jsx        # Product listing with search
│   ├── Cart.jsx            # Shopping cart
│   └── Profile.jsx         # User profile management
├── routes/
│   ├── ProtectedRoute.jsx  # Protected route wrapper
│   └── PublicRoute.jsx     # Public route wrapper
├── utils/
│   ├── auth.js             # Auth helper functions
│   ├── cart.js             # Cart localStorage helpers
│   └── validation.js       # Form validation utilities
├── App.jsx                 # Main app component with routing
└── main.jsx                # App entry point
```

## 🛠️ Technologies Used

- **React 19.2** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - Global state management
- **localStorage** - Data persistence
- **Fake Store API** - Product data source

## 📦 Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🔐 Authentication Flow

1. **Register:** Users create an account with name, email, and password
2. **Login:** Users authenticate with email and password
3. **Session Created:** 5-minute session starts on successful login
4. **Auto Logout:** Session automatically expires after 5 minutes
5. **Protected Access:** All dashboard routes require valid session

## 🛒 Shopping Cart Features

- **Add to Cart:** Click "Add to Cart" on any product
- **Prevent Duplicates:** Adding same item increases quantity
- **Quantity Controls:** +/- buttons to adjust quantity
- **Remove Items:** Delete button for each item
- **Subtotals:** Individual item subtotals displayed
- **Cart Total:** Real-time total with tax calculation
- **Persistence:** Cart saved in localStorage

## 📱 Responsive Design

- **Mobile:** Single column layout, hamburger menu
- **Tablet:** Two column grid for products
- **Desktop:** Multi-column grid, persistent sidebar

## ⚙️ Key Implementation Details

### Session Management
- Sessions expire exactly 5 minutes after login
- Countdown timer shows remaining time (MM:SS)
- Timer color changes based on time remaining:
  - Green: > 2 minutes
  - Orange: 1-2 minutes
  - Red: < 1 minute
- Auto-logout when timer reaches 0

### Form Validation
- Email format validation
- Password minimum length (6 characters)
- Required field validation
- Duplicate email check on registration
- Real-time error display

### State Management
- **AuthContext:** User authentication state
- **CartContext:** Shopping cart state
- Custom hooks for easy access
- localStorage for persistence

### Protected Routes
- Dashboard, Products, Cart, Profile require authentication
- Automatic redirect to login if not authenticated
- Redirect to dashboard if already logged in

## 🎨 Tailwind CSS Usage

All styling uses Tailwind utility classes:
- Responsive breakpoints (sm, md, lg, xl)
- Hover and focus states
- Animations and transitions
- Custom scrollbar styles
- Gradient backgrounds

## 📝 API Integration

**Fake Store API:** `https://fakestoreapi.com/products`

Features:
- Fetch all products on mount
- Display loading spinner during fetch
- Error handling with retry option
- Product images, titles, prices, ratings

## 🔄 State Persistence

### localStorage Keys:
- `users` - Array of registered users
- `session` - Current user session
- `cart` - Shopping cart items

## 🚨 Error Handling

- API fetch errors with retry
- Form validation errors
- Invalid credentials message
- Session expiry handling
- Empty state displays

## ✨ Best Practices

- ✅ Component separation and reusability
- ✅ Custom hooks for logic extraction
- ✅ Proper prop validation
- ✅ Clean code with comments
- ✅ Semantic HTML
- ✅ Accessible forms and buttons
- ✅ Performance optimizations
- ✅ No prop drilling (Context API)

## 📄 License

This project is created for interview demonstration purposes.

---

**Built with ❤️ using React + Vite + Tailwind CSS**

