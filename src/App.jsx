import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';
import CartDrawer from './components/CartDrawer';

import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import RestaurantDashboard from './pages/RestaurantDashboard';
import Menu from './pages/Menu';
import Checkout from './pages/Checkout';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <CartDrawer />
          <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/restaurant/:id" element={<Menu />} />
          
          <Route path="/checkout" element={
            <ProtectedRoute allowedRoles={['Customer']}>
              <Checkout />
            </ProtectedRoute>
          } />
          
          {/* Protected Dashboard Routes */}
          <Route 
            path="/customer-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Customer']}>
                <CustomerDashboard />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/restaurant-dashboard" 
            element={
              <ProtectedRoute allowedRoles={['Restaurant']}>
                <RestaurantDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
