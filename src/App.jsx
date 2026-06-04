import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import CartModal from './components/CartModal';
import CheckoutModal from './components/CheckoutModal';
import SuccessModal from './components/SuccessModal';
import LoginPage from './pages/LoginPage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import AdminPanel from './pages/AdminPanel';

function ProtectedRoute({ children, requiredRole }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/about'} replace />;
  }
  return children;
}

function AppLayout() {
  const { user } = useAuth();
  const { clearCart, total } = useCart();
  const navigate = useNavigate();
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  function handleCheckoutSuccess(fullName, totalPrice) {
    setShowCheckout(false);
    setShowCart(false);
    setSuccessMsg(
      `Transaction success by ${fullName} with total price $${totalPrice.toFixed(2)}.`
    );
  }

  function handleSuccessClose() {
    clearCart();
    setSuccessMsg('');
    navigate('/about');
  }

  const showNav = user !== null;

  return (
    <div className="min-h-screen flex flex-col">
      {showNav && <Navbar onCartClick={() => setShowCart(true)} />}

      <main className="flex-1">
        <Routes>
          <Route path="/login" element={user ? <Navigate to={user.role === 'admin' ? '/admin' : '/about'} /> : <LoginPage />} />

          <Route path="/about" element={
            <ProtectedRoute requiredRole="member"><AboutPage /></ProtectedRoute>
          } />

          <Route path="/products" element={
            <ProtectedRoute requiredRole="member">
              <ProductsPage onCartOpen={() => setShowCart(true)} />
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute requiredRole="admin"><AdminPanel /></ProtectedRoute>
          } />

          <Route path="*" element={
            user
              ? <Navigate to={user.role === 'admin' ? '/admin' : '/about'} />
              : <Navigate to="/login" />
          } />
        </Routes>
      </main>

      {showCart && (
        <CartModal
          onClose={() => setShowCart(false)}
          onCheckout={() => { setShowCart(false); setShowCheckout(true); }}
        />
      )}

      {showCheckout && (
        <CheckoutModal
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {successMsg && (
        <SuccessModal message={successMsg} onClose={handleSuccessClose} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppLayout />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
