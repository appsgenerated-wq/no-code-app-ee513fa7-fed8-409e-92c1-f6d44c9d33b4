import React, { useState } from 'react';
import { GlobeAltIcon, FireIcon, UserGroupIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password');

  const handleDemoLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FireIcon className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">FoodieFinds</span>
          </div>
          <div className="flex items-center space-x-4">
             <a href="/admin" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              Admin Panel
            </a>
            <button onClick={handleDemoLogin} className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Try Demo
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 sm:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
              Discover & Share <span className="text-blue-600">Amazing Recipes</span>
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-600">
              Join a community of food lovers. Find your next favorite meal, or share your culinary creations with the world.
            </p>
            <div className="mt-10 flex justify-center items-center gap-4">
              <button onClick={handleDemoLogin} className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all">
                Get Started <ArrowRightIcon className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900">Why You'll Love FoodieFinds</h2>
              <p className="mt-4 text-lg text-gray-600">Everything you need to explore the world of cooking.</p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600">
                  <GlobeAltIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">Explore Global Cuisine</h3>
                <p className="mt-4 text-gray-600">From Italian pasta to Japanese sushi, find authentic recipes from every corner of the globe.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600">
                  <FireIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">Share Your Creations</h3>
                <p className="mt-4 text-gray-600">Easily upload your own recipes with photos and instructions to inspire other foodies.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600">
                  <UserGroupIcon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">Join the Community</h3>
                <p className="mt-4 text-gray-600">Rate recipes, leave comments, and connect with a passionate community of home cooks and chefs.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
                <p>&copy; 2024 FoodieFinds. All rights reserved.</p>
                <p className="text-sm text-gray-400 mt-2">Powered by Manifest</p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
