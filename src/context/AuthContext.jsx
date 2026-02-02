// src/context/AuthContext.js
import React, { createContext } from 'react';

const AuthContext = createContext(null);

export class AuthProvider extends React.Component {
  state = {
    user: null,
    loading: true
  };

  componentDidMount() {
    // Vérifier si l'utilisateur est déjà connecté
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      this.setState({ user: JSON.parse(userData) });
    }
    this.setState({ loading: false });
  }
// Dans la méthode login, ajoutez des console.log
// Dans src/context/AuthContext.jsx, modifiez la méthode login :

login = async (email, password) => {
  try {
    // NE PAS envoyer le mot de passe dans l'URL ou le body
    // À la place, vérifiez côté client
    //Solution long terme : En production, utilisez HTTPS + hachage des mots de passe

    const response = await fetch('http://localhost:3001/users');
    const users = await response.json();
    
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      // CONVERTIR L'ID EN NOMBRE
      const token = btoa(`${email}:${Date.now()}`);
      const userData = {
        id: Number(foundUser.id),  // <-- CONVERSION ICI
        email: foundUser.email,
        name: foundUser.name
      };
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      this.setState({ user: userData });
      
      return { success: true, user: userData };
    }
    
    return { success: false, error: 'Email ou mot de passe incorrect' };
  } catch (error) {
    console.error('Erreur login:', error);
    return { success: false, error: 'Erreur de connexion' };
  }
};
  logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.setState({ user: null });
  };

  render() {
    const { user, loading } = this.state;
    
    return (
      <AuthContext.Provider 
        value={{ 
          user, 
          login: this.login, 
          logout: this.logout, 
          loading 
        }}
      >
        {this.props.children}
      </AuthContext.Provider>
    );
  }
}

// HOC pour utiliser le contexte dans les composants de classe
export const withAuth = (Component) => {
  return class WithAuth extends React.Component {
    static contextType = AuthContext;
    
    render() {
      return <Component {...this.props} auth={this.context} />;
    }
  };
};

// Hook pour les composants fonction (si nécessaire)
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};