import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingState from './LoadingState';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading, sessionExpired } = useAuth();
  const location = useLocation();

  if (loading) return <LoadingState fullScreen label="Checking your session..." />;

  if (!isAuthenticated) {
    return (
      <Navigate
        to={sessionExpired ? '/login?expired=1' : '/login'}
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  return children;
}
