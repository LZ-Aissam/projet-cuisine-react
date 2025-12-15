import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// composant pour la page de login
export function Login() {
  // state pour stocker ce que l'utilisateur tape dans les champs
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // pour afficher les erreurs

  // on récupere la fonction login depuis le context
  const { login } = useAuth();
  // useNavigate pour rediriger l'utilisateur apres connexion
  const navigate = useNavigate();

  // fonction qui s'execute quand on submit le formulaire
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // empeche le rechargement de la page
    setError(''); // on efface les anciennes erreurs

    // on essaye de se connecter avec les identifiants
    const success = login(username, password);

    if (success) {
      // si ca marche on redirige vers la home
      navigate('/');
    } else {
      // sinon on affiche une erreur
      setError('Invalid username or password');
    }
  };

  return (
    // conteneur principal avec style inline pour centrer
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#e0e0e0'
    }}>
      {/* boite de login */}
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        border: '1px solid #ccc',
        width: '350px'
      }}>
        <h1 style={{ marginTop: 0, textAlign: 'center' }}>Tasty Recipes</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
          Login to access the app
        </p>

        {/* formulaire de connexion */}
        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
          {/* champ username */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)} // met a jour le state quand on tape
              placeholder="Enter username"
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ccc'
              }}
            />
          </div>

          {/* champ password */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ccc'
              }}
            />
          </div>

          {/* affichage de l'erreur si ya un probleme */}
          {error && (
            <div style={{
              backgroundColor: '#ffcccc',
              color: 'red',
              padding: '10px',
              marginBottom: '10px'
            }}>
              {error}
            </div>
          )}

          {/* bouton pour se connecter */}
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
        </form>

        {/* petit hint pour le prof avec les identifiants */}
        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #ddd',
          fontSize: '12px',
          textAlign: 'center'
        }}>
          <p style={{ margin: 0 }}>Hint: username: student / password: cuisine2025</p>
        </div>
      </div>
    </div>
  );
}
