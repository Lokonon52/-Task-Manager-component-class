// src/components/PrivateRoute.jsx - VERSION CORRIGÉE
import React from 'react';
import { Route, Redirect, withRouter } from 'react-router-dom';
import { withAuth } from '../context/AuthContext';

class PrivateRoute extends React.Component {
  componentDidUpdate(prevProps) {
    // Force le re-render quand l'URL change
    if (this.props.location.pathname !== prevProps.location.pathname) {
      this.forceUpdate();
    }
  }

  render() {
    const { component: Component, auth, location, ...rest } = this.props;

    if (auth.loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    return (
      <Route
        {...rest}
        render={(props) =>
          auth.user ? (
            <Component {...props} />
          ) : (
            <Redirect 
              to={{
                pathname: "/login",
                state: { from: location } // Sauvegarde l'URL d'origine
              }} 
            />
          )
        }
      />
    );
  }
}

// Ajoutez withRouter pour avoir accès à location
export default withRouter(withAuth(PrivateRoute));