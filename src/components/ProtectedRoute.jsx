import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const { cart } = useContext(CartContext);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  return children;
}

export default ProtectedRoute;