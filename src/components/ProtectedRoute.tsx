import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

// composant pour protéger les routes qui nécessitent d'etre connecté
// si pas connecté ca redirige vers le login
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  // on récupere le statut de connexion
  const { isAuthenticated } = useAuth();

  // si pas connecté on redirige
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // sinon on affiche le contenu
  return <>{children}</>;
}
