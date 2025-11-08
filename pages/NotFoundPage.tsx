
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-24 text-center">
      <h1 className="text-9xl font-bold text-zion-gold">404</h1>
      <h2 className="text-4xl font-serif text-zion-maroon mt-4 mb-6">Page Not Found</h2>
      <p className="text-lg text-gray-700 mb-8">
        Oops! The page you are looking for does not exist. It might have been moved or deleted.
      </p>
      <Link
        to="/"
        className="bg-zion-maroon text-white font-bold py-3 px-8 rounded-full hover:bg-opacity-80 transition-colors duration-300 text-lg"
      >
        Go Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
