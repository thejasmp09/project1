import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Film, Bookmark } from 'lucide-react';
import { Input } from './ui/input';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f10]/95 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-2 rounded-lg transform group-hover:scale-105 transition-transform duration-200">
              <Film className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">WatchList</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search movies and TV shows..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400 focus:border-red-600 focus:ring-red-600 transition-colors duration-200"
              />
            </div>
          </form>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
            >
              Browse
            </Link>
            <Link
              to="/watchlist"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200 font-medium group"
            >
              <Bookmark className="h-5 w-5 group-hover:fill-white transition-all duration-200" />
              <span>My Watchlist</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;