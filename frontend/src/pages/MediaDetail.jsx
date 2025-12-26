import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockMediaData, isInWatchlist, addToWatchlist, removeFromWatchlist, toggleWatched, getWatchedStatus, getUserRatings, setUserRating, getUserReviews, setUserReview } from '../mock';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Card } from '../components/ui/card';
import { ArrowLeft, Bookmark, Star, Clock, Calendar, Check, Edit2 } from 'lucide-react';
import { toast } from '../hooks/use-toast';

const MediaDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const media = mockMediaData.find(m => m.id === parseInt(id));

  const [inWatchlist, setInWatchlist] = useState(false);
  const [isWatched, setIsWatched] = useState(false);
  const [userRating, setUserRatingState] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [userReview, setUserReviewState] = useState('');
  const [isEditingReview, setIsEditingReview] = useState(false);

  useEffect(() => {
    if (media) {
      setInWatchlist(isInWatchlist(media.id));
      const watched = getWatchedStatus();
      setIsWatched(watched[media.id] || false);
      
      const ratings = getUserRatings();
      setUserRatingState(ratings[media.id] || 0);
      
      const reviews = getUserReviews();
      setUserReviewState(reviews[media.id] || '');
    }
  }, [media]);

  if (!media) {
    return (
      <div className="min-h-screen bg-[#0f0f10] pt-16 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Media not found</h2>
          <Button onClick={() => navigate('/')} variant="outline" className="border-gray-700 text-white">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handleWatchlistToggle = () => {
    if (inWatchlist) {
      removeFromWatchlist(media.id);
      setInWatchlist(false);
      toast({ title: "Removed from watchlist" });
    } else {
      addToWatchlist(media.id);
      setInWatchlist(true);
      toast({ title: "Added to watchlist" });
    }
  };

  const handleWatchedToggle = () => {
    toggleWatched(media.id);
    setIsWatched(!isWatched);
    toast({ title: isWatched ? "Marked as unwatched" : "Marked as watched" });
  };

  const handleRatingClick = (rating) => {
    setUserRating(media.id, rating);
    setUserRatingState(rating);
    toast({ title: `Rated ${rating}/10` });
  };

  const handleSaveReview = () => {
    setUserReview(media.id, userReview);
    setIsEditingReview(false);
    toast({ title: "Review saved" });
  };

  return (
    <div className="min-h-screen bg-[#0f0f10] pt-16">
      {/* Backdrop Section */}
      <div className="relative h-[600px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${media.backdrop}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f10] via-[#0f0f10]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f10] via-transparent to-transparent" />
        </div>

        {/* Back Button */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <Button
            onClick={() => navigate(-1)}
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-end">
            {/* Poster */}
            <div className="flex-shrink-0">
              <img
                src={media.poster}
                alt={media.title}
                className="w-64 rounded-lg shadow-2xl border-2 border-gray-800"
              />
            </div>

            {/* Info */}
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <Badge className="bg-red-600 text-white border-0 text-sm px-3 py-1">
                  {media.type === 'tv' ? 'TV Series' : 'Movie'}
                </Badge>
                <Badge variant="outline" className="border-gray-700 text-gray-300 text-sm px-3 py-1">
                  {media.year}
                </Badge>
              </div>

              <h1 className="text-5xl font-bold text-white tracking-tight">{media.title}</h1>

              <div className="flex items-center space-x-6 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-xl font-semibold text-white">{media.rating}</span>
                  <span className="text-gray-400">/10</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>{media.runtime} min</span>
                </div>

                {media.seasons && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>{media.seasons} {media.seasons === 1 ? 'Season' : 'Seasons'}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {media.genres.map((genre, index) => (
                  <Badge key={index} variant="outline" className="border-gray-700 text-gray-300">
                    {genre}
                  </Badge>
                ))}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl">{media.plot}</p>

              <div className="flex items-center space-x-4 pt-4">
                <Button
                  onClick={handleWatchlistToggle}
                  className={`${
                    inWatchlist
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-white hover:bg-gray-200 text-black'
                  } font-semibold px-6 transition-all duration-200`}
                >
                  <Bookmark className={`mr-2 h-5 w-5 ${inWatchlist ? 'fill-white' : ''}`} />
                  {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                </Button>

                <Button
                  onClick={handleWatchedToggle}
                  variant="outline"
                  className={`${
                    isWatched
                      ? 'border-green-600 bg-green-600 text-white hover:bg-green-700'
                      : 'border-gray-700 text-white hover:bg-gray-800'
                  } font-semibold px-6 transition-all duration-200`}
                >
                  <Check className={`mr-2 h-5 w-5 ${isWatched ? 'fill-white' : ''}`} />
                  {isWatched ? 'Watched' : 'Mark as Watched'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Cast and Crew */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Cast & Crew</h2>
          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="space-y-4">
              <div>
                <span className="text-gray-400 font-medium">
                  {media.type === 'tv' ? 'Creator:' : 'Director:'}
                </span>
                <span className="text-white ml-3">
                  {media.type === 'tv' ? media.creator : media.director}
                </span>
              </div>
              <div>
                <span className="text-gray-400 font-medium">Cast:</span>
                <span className="text-white ml-3">{media.cast.join(', ')}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Your Rating */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Your Rating</h2>
          <Card className="bg-gray-900 border-gray-800 p-6">
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rating) => (
                <button
                  key={rating}
                  onClick={() => handleRatingClick(rating)}
                  onMouseEnter={() => setHoveredRating(rating)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform duration-150 hover:scale-110"
                >
                  <Star
                    className={`h-8 w-8 transition-colors duration-150 ${
                      rating <= (hoveredRating || userRating)
                        ? 'text-yellow-500 fill-yellow-500'
                        : 'text-gray-600'
                    }`}
                  />
                </button>
              ))}
              {userRating > 0 && (
                <span className="text-white font-semibold ml-4 text-xl">{userRating}/10</span>
              )}
            </div>
          </Card>
        </div>

        {/* Your Review */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Your Review</h2>
            {userReview && !isEditingReview && (
              <Button
                onClick={() => setIsEditingReview(true)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            )}
          </div>
          <Card className="bg-gray-900 border-gray-800 p-6">
            {isEditingReview || !userReview ? (
              <div className="space-y-4">
                <Textarea
                  value={userReview}
                  onChange={(e) => setUserReviewState(e.target.value)}
                  placeholder="Share your thoughts about this title..."
                  className="min-h-[150px] bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-red-600 focus:ring-red-600"
                />
                <div className="flex space-x-2">
                  <Button onClick={handleSaveReview} className="bg-red-600 hover:bg-red-700">
                    Save Review
                  </Button>
                  {userReview && (
                    <Button
                      onClick={() => setIsEditingReview(false)}
                      variant="outline"
                      className="border-gray-700 text-white hover:bg-gray-800"
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{userReview}</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MediaDetail;