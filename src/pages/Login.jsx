// src/pages/Login.js
import React from "react";
import { withRouter } from "react-router-dom";
import { withAuth } from "../context/AuthContext";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      error: "",
      loading: false,
    };
  }

// Dans src/pages/Login.jsx, remplacez TOUTE la méthode handleSubmit par :
handleSubmit = async (e) => {
  e.preventDefault();
  this.setState({ error: '', loading: true });

  try {
    const result = await this.props.auth.login(
      this.state.email, 
      this.state.password
    );
    
    if (result.success) {
      // SOLUTION : Utilisez window.location au lieu de history.push
      window.location.href = '/dashboard';
      // Ou si vous préférez avec un délai :
      // setTimeout(() => {
      //   window.location.href = '/dashboard';
      // }, 100);
    } else {
      this.setState({ error: result.error });
    }
  } catch (err) {
    this.setState({ error: 'Une erreur est survenue' });
  } finally {
    this.setState({ loading: false });
  }
};
  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  render() {
    const { email, password, error, loading } = this.state;

    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Task Manager Dashboard
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Connectez-vous pour gérer vos tâches
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={this.handleSubmit}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={this.handleChange}
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Email"
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">
                  Mot de passe
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={this.handleChange}
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Mot de passe"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-500 text-sm text-center">{error}</div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {loading ? "Connexion..." : "Se connecter"}
              </button>
            </div>
          </form>

          <div className="text-center text-sm text-gray-600">
            <p>Utilisateurs de test :</p>
            <p>admin@test.com / 123456</p>
            <p>user@test.com / 123456</p>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(withAuth(Login));
