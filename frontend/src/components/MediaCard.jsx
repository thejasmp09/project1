import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Star, Play, Check } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { isInWatchlist, addToWatchlist, removeFromWatchlist, getWatchedStatus } from '../mock';

const MediaCard = ({ media, onWatchlistChange }) => {
  const navigate = useNavigate();
  const [inWatchlist, setInWatchlist] = useState(false);
  const [isWatched, setIsWatched] = useState(false);

  useEffect(() => {
    setInWatchlist(isInWatchlist(media.id));
    const watched = getWatchedStatus();
    setIsWatched(watched[media.id] || false);
  }, [media.id]);

  const handleWatchlistToggle = (e) => {
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(media.id);
      setInWatchlist(false);
    } else {
      addToWatchlist(media.id);
      setInWatchlist(true);
    }
    if (onWatchlistChange) {
      onWatchlistChange();
    }
  };

  const handleCardClick = () => {
    navigate(`/media/${media.id}`);
  };

  return (
    <Card
      onClick={handleCardClick}
      className="group relative overflow-hidden bg-gray-900 border-gray-800 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:border-red-600 hover:shadow-xl hover:shadow-red-600/20"
    >
      {/* Poster Image */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={media.poster}
          alt={media.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
            <Button
              size="sm"
              className="w-full bg-white text-black hover:bg-gray-200 font-semibold"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/media/${media.id}`);
              }}
            >
              <Play className="h-4 w-4 mr-2 fill-black" />
              View Details
            </Button>
          </div>
        </div>

        {/* Type Badge */}
        <Badge className="absolute top-2 left-2 bg-black/80 text-white border-0">
          {media.type === 'tv' ? 'TV' : 'Movie'}
        </Badge>

        {/* Watchlist Button */}
        <Button
          size="icon"
          variant="ghost"
          onClick={handleWatchlistToggle}
          className={`absolute top-2 right-2 h-8 w-8 rounded-full transition-all duration-200 ${
            inWatchlist
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-black/60 hover:bg-black/80 text-white'
          }`}
        >
          <Bookmark className={`h-4 w-4 ${inWatchlist ? 'fill-white' : ''}`} />
        </Button>

        {/* Watched Indicator */}
        {isWatched && (
          <div className="absolute bottom-2 right-2 bg-green-600 rounded-full p-1.5">
            <Check className="h-3 w-3 text-white" />
          </div>
        )}
      </div>

      {/* Card Info */}
      <div className="p-4 space-y-2">
        <h3 className="font-bold text-white text-base line-clamp-1 group-hover:text-red-600 transition-colors duration-200">
          {media.title}
        </h3>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">{media.year}</span>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
            <span className="text-white font-semibold">{media.rating}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {media.genres.slice(0, 2).map((genre, index) => (
            <Badge
              key={index}
              variant="outline"
              className="text-xs border-gray-700 text-gray-300"
            >
              {genre}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default MediaCard;