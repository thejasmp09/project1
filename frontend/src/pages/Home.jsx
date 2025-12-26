import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockMediaData } from '../mock';
import MediaCard from '../components/MediaCard';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Filter } from 'lucide-react';

const Home = () => {
  const [searchParams] = useSearchParams();
  const [filteredMedia, setFilteredMedia] = useState(mockMediaData);
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [showFilters, setShowFilters] = useState(false);

  // Get all unique genres
  const allGenres = ['all', ...new Set(mockMediaData.flatMap(media => media.genres))];

  useEffect(() => {
    let filtered = [...mockMediaData];

    // Search filter
    const searchQuery = searchParams.get('search');
    if (searchQuery) {
      filtered = filtered.filter(media =>
        media.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Genre filter
    if (selectedGenre !== 'all') {
      filtered = filtered.filter(media => media.genres.includes(selectedGenre));
    }

    // Type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter(media => media.type === selectedType);
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'year') return b.year - a.year;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

    setFilteredMedia(filtered);
  }, [searchParams, selectedGenre, selectedType, sortBy]);

  return (
    <div className="min-h-screen bg-[#0f0f10] pt-16">
      {/* Hero Section */}
      <div className="relative h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${mockMediaData[0].backdrop}')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>
        
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">
            Unlimited movies,<br />TV shows, and more
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl">
            Track what you want to watch. Discover trending content. Rate and review your favorites.
          </p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Browse Content</h2>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="border-gray-700 text-white hover:bg-gray-800"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        {showFilters && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Type Filter */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Type</label>
                <Tabs value={selectedType} onValueChange={setSelectedType}>
                  <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                    <TabsTrigger value="all" className="data-[state=active]:bg-red-600">All</TabsTrigger>
                    <TabsTrigger value="movie" className="data-[state=active]:bg-red-600">Movies</TabsTrigger>
                    <TabsTrigger value="tv" className="data-[state=active]:bg-red-600">TV Shows</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Genre Filter */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Genre</label>
                <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Select genre" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    {allGenres.map(genre => (
                      <SelectItem key={genre} value={genre} className="text-white hover:bg-gray-700">
                        {genre === 'all' ? 'All Genres' : genre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Sort Filter */}
              <div>
                <label className="text-sm font-medium text-gray-300 mb-2 block">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="rating" className="text-white hover:bg-gray-700">Highest Rated</SelectItem>
                    <SelectItem value="year" className="text-white hover:bg-gray-700">Newest</SelectItem>
                    <SelectItem value="title" className="text-white hover:bg-gray-700">Title A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-400">
            Showing {filteredMedia.length} {filteredMedia.length === 1 ? 'result' : 'results'}
          </p>
        </div>

        {/* Media Grid */}
        {filteredMedia.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredMedia.map(media => (
              <MediaCard key={media.id} media={media} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;