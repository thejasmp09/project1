import React, { useState, useEffect } from 'react';
import { mockMediaData, getWatchlist } from '../mock';
import MediaCard from '../components/MediaCard';
import { Bookmark } from 'lucide-react';

const Watchlist = () => {
  const [watchlistMedia, setWatchlistMedia] = useState([]);

  const loadWatchlist = () => {
    const watchlistIds = getWatchlist();
    const media = mockMediaData.filter(m => watchlistIds.includes(m.id));
    setWatchlistMedia(media);
  };

  useEffect(() => {
    loadWatchlist();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f10] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-3 rounded-lg">
              <Bookmark className="h-8 w-8 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">My Watchlist</h1>
              <p className="text-gray-400 mt-2">Your personal collection of must-watch content</p>
            </div>
          </div>
        </div>

        {/* Watchlist Content */}
        {watchlistMedia.length > 0 ? (
          <>
            <div className="mb-6">
              <p className="text-gray-400">
                {watchlistMedia.length} {watchlistMedia.length === 1 ? 'item' : 'items'} in your watchlist
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {watchlistMedia.map(media => (
                <MediaCard key={media.id} media={media} onWatchlistChange={loadWatchlist} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 max-w-md mx-auto">
              <Bookmark className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Your watchlist is empty</h3>
              <p className="text-gray-400">
                Start adding movies and TV shows to keep track of what you want to watch.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Watchlist;