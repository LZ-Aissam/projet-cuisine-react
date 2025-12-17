import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { RecipeDetail } from './pages/RecipeDetail';
import { Favorites } from './pages/Favorites';
import { ProtectedRoute } from './components/ProtectedRoute';

// composant qui gere toutes les routes de l'application
function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* route login - si deja connecté on redirige vers home */}
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
      />

      {/* routes protégées - faut etre connecté pour y acceder */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/recipe/:id"
        element={
          <ProtectedRoute>
            <RecipeDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/favorites"
        element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        }
      />

      {/* toutes les autres routes redirigent vers home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// composant principal de l'app
function App() {
  return (
    // BrowserRouter permet d'utiliser les routes dans l'app
    <BrowserRouter>
      {/* AuthProvider donne acces au context d'auth partout dans l'app */}
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
