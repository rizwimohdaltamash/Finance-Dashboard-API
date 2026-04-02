# Finance Dashboard Frontend

## 🛠️ Technology Stack

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4.0-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.17+-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-1.6.2-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2.10.3-8884D8?style=for-the-badge&logo=recharts&logoColor=white)

## 📖 Application Overview

A React-based finance dashboard frontend built with Vite and Tailwind CSS for fast, responsive, role-aware data visualization. It connects to the backend API to support authentication, transaction management, admin user inspection, and chart-driven analytics across dashboard views.

**Assessment Alignment**: This frontend supports the backend assignment by providing clear role-based experiences, authenticated API consumption, dashboard summaries, transaction filtering, and admin view-as-user navigation.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- Backend API running locally or deployed

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Create `.env` file**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

3. **Start the development server**
```bash
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## 📁 Project Structure

```text
src/
├── api/
│   └── axiosInstance.js       # Axios configuration + interceptors
├── pages/
│   ├── Login.jsx              # Login page with validation
│   ├── Register.jsx           # Register page with confirmation
│   ├── Dashboard.jsx          # Analytics dashboard with charts
│   ├── Transactions.jsx       # Transaction management
│   └── Users.jsx              # User management (admin)
├── components/
│   ├── Navbar.jsx             # Header navigation
│   ├── Sidebar.jsx            # Side navigation
│   ├── ProtectedRoute.jsx     # Route guard
│   ├── TransactionCard.jsx    # Transaction display
│   ├── Toast.jsx              # Toast notifications
│   ├── LoadingSpinner.jsx     # Loading indicator
│   ├── Pagination.jsx         # Pagination control
│   ├── SearchBar.jsx          # Search input
│   ├── StatCard.jsx           # Metric card
│   ├── FilterBar.jsx          # Filter controls
│   ├── CategoryChart.jsx      # Pie chart
│   ├── MonthlyTrendsChart.jsx # Area chart
│   └── IncomeExpenseChart.jsx # Bar chart
├── context/
│   ├── AuthContext.jsx        # Auth state management
│   └── ToastContext.jsx       # Toast state management
├── hooks/
│   ├── useAuth.js             # Auth hook
│   └── useToast.js            # Toast hook
├── App.jsx                    # Main router
├── main.jsx                   # React DOM render
└── index.css                  # Tailwind directives
```

## ✨ Features

### 🔐 Authentication
- User registration with validation
- User login with error handling
- JWT token management
- Automatic logout on token expiration
- Protected routes

### 💳 Transactions
- View transactions with pagination
- Create new transactions
- Edit/Delete transactions
- Filter by type and category
- Search transactions
- Loading states and error handling

### 👥 User Management
- View all users for admin
- Edit user role/status in a modal
- Delete users with confirmation
- Toast notifications for actions

### 📊 Dashboard
- Summary stats for income, expense, and balance
- Interactive pie chart for category breakdowns
- Interactive area chart for monthly trends
- Interactive bar chart for income vs expense
- Recent transactions table
- Responsive layout

### 🎨 UI Components
- Toast notifications for success, error, warning, and info
- Loading spinners in multiple sizes
- Smart pagination
- Debounced search
- Form validation with inline errors
- Modal dialogs
- Responsive design

## 🏗️ Architecture

- **Pages**: Route-level screens
- **Components**: Reusable UI blocks
- **Context**: Global auth and toast state
- **Hooks**: Shared React logic
- **API**: Centralized Axios instance with interceptors

## 🔐 Security

- JWT token stored in localStorage
- Token sent in Authorization header
- Auto-logout on 401 errors
- Protected routes via `ProtectedRoute`
- Input validation across forms

## 📱 Vercel Deployment

This client is configured for Vercel deployment with [vercel.json](vercel.json).

- Build command: `npm run build`
- Output directory: `dist`
- SPA routing rewrite: all routes map to `index.html`

## 📜 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

