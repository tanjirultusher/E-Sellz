# E-Sellz - Educational Toys E-commerce Platform

E-Sellz is a modern e-commerce platform built with Next.js, specializing in educational toys and learning materials for children. The platform features a comprehensive product catalog, user authentication, and a responsive design optimized for both desktop and mobile devices.

## 🚀 Features Overview

### 🏠 **Landing Page**
- **Hero Section** - Welcome banner with call-to-action
- **Features Showcase** - Quality products, fast delivery, best prices
- **Categories Grid** - Popular toy categories display
- **Statistics** - Total products, happy customers, coverage areas
- **Customer Testimonials** - Real user reviews and ratings
- **Newsletter Subscription** - Email signup for updates
- **Call-to-Action** - Direct link to product catalog

### 🔐 **Authentication System**
- **Mock Login** - Demo credentials (admin@example.com / 123456)
- **Cookie-based Sessions** - 7-day authentication persistence
- **Protected Routes** - Dashboard access control
- **Dynamic Navigation** - Login/logout button with user email display
- **Auto-redirect** - Prevents authenticated users from accessing login page

### 🛍️ **Product Catalog**
- **Items List Page** - Grid layout with product cards
- **Product Details** - Individual product pages with full information
- **Dynamic Routing** - ID-based product URLs
- **Product Features**:
  - High-quality images
  - Pricing with discount calculations
  - Star ratings and review counts
  - Product descriptions in English and Bangla
  - Q&A sections
  - Related products suggestions

### 📝 **Content Pages**
- **Blog Page** - Educational articles about child development and toys
- **Contact Page** - Contact form, business information, and social media links

### 🎨 **Design & UI**
- **Responsive Design** - Mobile-first approach
- **TailwindCSS + DaisyUI** - Modern component library
- **Consistent Styling** - Unified design system
- **Interactive Elements** - Hover effects, loading states, animations

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v18 or higher)
- npm, yarn, pnpm, or bun

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-sellz
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Demo Credentials
- **Email**: admin@example.com
- **Password**: 123456

## 🗺️ Route Summary

| Route | Description | Access Level |
|-------|-------------|--------------|
| `/` | Landing page with 7 sections | Public |
| `/login` | User authentication page | Public |
| `/items` | Product catalog/list page | Public |
| `/items/[id]` | Individual product details | Public |
| `/dashboard` | User dashboard | Protected |
| `/blog` | Educational blog posts | Public |
| `/contact` | Contact form and information | Public |

## 📋 Implemented Features

### ✅ **Core Functionality**
- [x] **Landing Page** - 7 comprehensive sections
- [x] **Authentication** - Mock login with cookie storage
- [x] **Route Protection** - Dashboard requires authentication
- [x] **Product Catalog** - Items list with search and filtering
- [x] **Product Details** - Individual product pages
- [x] **Dynamic Routing** - ID-based product URLs
- [x] **Responsive Design** - Mobile and desktop optimized

### ✅ **User Experience**
- [x] **Navigation** - Dynamic navbar with auth state
- [x] **Loading States** - Smooth transitions and feedback
- [x] **Error Handling** - Graceful error messages
- [x] **Form Validation** - Input validation and feedback
- [x] **Image Optimization** - Next.js Image component

### ✅ **Content Management**
- [x] **Product Data** - JSON-based product catalog
- [x] **Blog Content** - Educational articles and tips
- [x] **Contact Information** - Business details and contact form
- [x] **Social Media** - Links and integration ready

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.jsx           # Landing page
│   ├── login/page.jsx     # Login page
│   ├── items/
│   │   ├── page.jsx       # Products list
│   │   └── [id]/page.jsx  # Product details
│   ├── dashboard/page.jsx # Protected dashboard
│   ├── blog/page.jsx      # Blog page
│   ├── contact/page.jsx   # Contact page
│   └── layout.jsx         # Root layout
├── components/            # Reusable components
│   ├── auth/             # Authentication components
│   ├── buttons/          # Button components
│   ├── form/             # Form components
│   ├── navbar/           # Navigation components
│   ├── footer/           # Footer component
│   └── Logo/             # Logo component
├── data/
│   └── toys.json         # Product data
└── utils/
    └── auth.js           # Authentication utilities
```

## 🎯 Key Features Explanation

### **Authentication Flow**
The authentication system uses browser cookies to maintain user sessions. When users log in with the demo credentials, their authentication state is stored in cookies with a 7-day expiration. The system includes:
- Real-time authentication state updates across components
- Automatic redirection for protected routes
- Dynamic UI updates based on authentication status

### **Product Management**
Products are managed through a JSON file (`toys.json`) containing educational toys data. Each product includes:
- Unique ID for routing
- Multiple images and descriptions
- Pricing with discount calculations
- Customer reviews and ratings
- Q&A sections for customer support

### **Responsive Design**
The application uses a mobile-first approach with TailwindCSS and DaisyUI components. The design adapts seamlessly across:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop computers (1024px+)



