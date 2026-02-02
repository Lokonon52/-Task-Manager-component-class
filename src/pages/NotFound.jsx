// src/pages/NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';

class NotFound extends React.Component {
  render() {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center">
            <h1 className="text-9xl font-bold text-blue-600">404</h1>
            <h2 className="mt-4 text-3xl font-bold text-gray-900">Page non trouvée</h2>
            <p className="mt-2 text-gray-600">
              La page que vous recherchez n'existe pas.
            </p>
            <div className="mt-6">
              <Link
                to="/dashboard"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Retour au dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default NotFound;