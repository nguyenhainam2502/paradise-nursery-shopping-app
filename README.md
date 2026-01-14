# Paradise Nursery Shopping Application

Welcome to **Paradise Nursery** - Your one-stop online shop for beautiful houseplants! 🌿

## Project Description

Paradise Nursery is a modern e-commerce web application built with React and Redux that allows users to browse a curated collection of houseplants, add them to their shopping cart, manage quantities, and proceed to checkout. The application features an intuitive interface with smooth animations and a premium design aesthetic.

## Features

- **Beautiful Landing Page**: Eye-catching design with company branding and call-to-action
- **Product Catalog**: Browse 18+ unique houseplants across multiple categories
  - Indoor Plants
  - Succulents & Cacti
  - Air Purifying Plants
- **Shopping Cart**: Full cart management with:
  - Add/Remove items
  - Adjust quantities
  - Real-time cost calculation
  - Item count badge on navigation
- **Responsive Navigation**: Seamless navigation between pages
- **Redux State Management**: Efficient state handling with Redux Toolkit

## Technologies Used

- **React 18**: Modern UI library
- **Redux Toolkit**: State management
- **React Router DOM**: Client-side routing
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with modern design patterns

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd coursera
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

Create a production build:
```bash
npm run build
```

## Project Structure

```
coursera/
├── src/
│   ├── components/
│   │   ├── AboutUs.jsx
│   │   ├── ProductList.jsx
│   │   └── CartItem.jsx
│   ├── redux/
│   │   ├── store.js
│   │   └── CartSlice.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## Usage

1. **Browse Plants**: Click "Get Started" on the landing page to view all available plants
2. **Add to Cart**: Click the "Add to Cart" button on any plant
3. **View Cart**: Click the cart icon in the navigation bar
4. **Manage Items**: Adjust quantities or remove items from your cart
5. **Checkout**: Click "Checkout" when ready (Coming Soon feature)

## Author

Created for the Coursera Final Project: Paradise Nursery Shopping Application

## License

This project is created for educational purposes as part of a Coursera assignment.
