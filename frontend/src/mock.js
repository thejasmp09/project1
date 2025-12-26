// Mock data for movies and TV shows
// This will be replaced with TMDB API integration later

export const mockMediaData = [
  {
    id: 1,
    title: "Inception",
    type: "movie",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&h=600&fit=crop",
    year: 2010,
    genres: ["Action", "Sci-Fi", "Thriller"],
    rating: 8.8,
    runtime: 148,
    plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    director: "Christopher Nolan"
  },
  {
    id: 2,
    title: "Breaking Bad",
    type: "tv",
    poster: "https://images.unsplash.com/photo-1574267432644-f610a6733017?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=1200&h=600&fit=crop",
    year: 2008,
    genres: ["Crime", "Drama", "Thriller"],
    rating: 9.5,
    runtime: 49,
    seasons: 5,
    plot: "A high school chemistry teacher turned methamphetamine producer partners with a former student to secure his family's financial future.",
    cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    creator: "Vince Gilligan"
  },
  {
    id: 3,
    title: "The Dark Knight",
    type: "movie",
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1200&h=600&fit=crop",
    year: 2008,
    genres: ["Action", "Crime", "Drama"],
    rating: 9.0,
    runtime: 152,
    plot: "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological tests to fight injustice.",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    director: "Christopher Nolan"
  },
  {
    id: 4,
    title: "Stranger Things",
    type: "tv",
    poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?w=1200&h=600&fit=crop",
    year: 2016,
    genres: ["Drama", "Fantasy", "Horror"],
    rating: 8.7,
    runtime: 51,
    seasons: 4,
    plot: "When a young boy disappears, his mother, friends, and the police chief find themselves facing supernatural forces and government conspiracies.",
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder"],
    creator: "The Duffer Brothers"
  },
  {
    id: 5,
    title: "Interstellar",
    type: "movie",
    poster: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1200&h=600&fit=crop",
    year: 2014,
    genres: ["Adventure", "Drama", "Sci-Fi"],
    rating: 8.6,
    runtime: 169,
    plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    director: "Christopher Nolan"
  },
  {
    id: 6,
    title: "The Crown",
    type: "tv",
    poster: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1200&h=600&fit=crop",
    year: 2016,
    genres: ["Biography", "Drama", "History"],
    rating: 8.6,
    runtime: 58,
    seasons: 6,
    plot: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton"],
    creator: "Peter Morgan"
  },
  {
    id: 7,
    title: "Pulp Fiction",
    type: "movie",
    poster: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=600&fit=crop",
    year: 1994,
    genres: ["Crime", "Drama"],
    rating: 8.9,
    runtime: 154,
    plot: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
    director: "Quentin Tarantino"
  },
  {
    id: 8,
    title: "Game of Thrones",
    type: "tv",
    poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1536329583941-14287ec6fc4e?w=1200&h=600&fit=crop",
    year: 2011,
    genres: ["Action", "Adventure", "Drama"],
    rating: 9.2,
    runtime: 57,
    seasons: 8,
    plot: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.",
    cast: ["Emilia Clarke", "Peter Dinklage", "Kit Harington"],
    creator: "David Benioff"
  },
  {
    id: 9,
    title: "The Shawshank Redemption",
    type: "movie",
    poster: "https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=1200&h=600&fit=crop",
    year: 1994,
    genres: ["Drama"],
    rating: 9.3,
    runtime: 142,
    plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
    director: "Frank Darabont"
  },
  {
    id: 10,
    title: "The Witcher",
    type: "tv",
    poster: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&h=600&fit=crop",
    year: 2019,
    genres: ["Action", "Adventure", "Fantasy"],
    rating: 8.0,
    runtime: 60,
    seasons: 3,
    plot: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    creator: "Lauren Schmidt Hissrich"
  },
  {
    id: 11,
    title: "The Matrix",
    type: "movie",
    poster: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop",
    year: 1999,
    genres: ["Action", "Sci-Fi"],
    rating: 8.7,
    runtime: 136,
    plot: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    director: "Lana Wachowski"
  },
  {
    id: 12,
    title: "Westworld",
    type: "tv",
    poster: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1200&h=600&fit=crop",
    year: 2016,
    genres: ["Drama", "Mystery", "Sci-Fi"],
    rating: 8.5,
    runtime: 62,
    seasons: 4,
    plot: "At the intersection of the near future and the reimagined past, waits a world in which every human appetite can be indulged.",
    cast: ["Evan Rachel Wood", "Jeffrey Wright", "Ed Harris"],
    creator: "Jonathan Nolan"
  }
];

// Helper functions for local storage
export const getWatchlist = () => {
  const watchlist = localStorage.getItem('watchlist');
  return watchlist ? JSON.parse(watchlist) : [];
};

export const addToWatchlist = (mediaId) => {
  const watchlist = getWatchlist();
  if (!watchlist.includes(mediaId)) {
    watchlist.push(mediaId);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }
};

export const removeFromWatchlist = (mediaId) => {
  const watchlist = getWatchlist();
  const updated = watchlist.filter(id => id !== mediaId);
  localStorage.setItem('watchlist', JSON.stringify(updated));
};

export const isInWatchlist = (mediaId) => {
  const watchlist = getWatchlist();
  return watchlist.includes(mediaId);
};

export const getWatchedStatus = () => {
  const watched = localStorage.getItem('watched');
  return watched ? JSON.parse(watched) : {};
};

export const toggleWatched = (mediaId) => {
  const watched = getWatchedStatus();
  watched[mediaId] = !watched[mediaId];
  localStorage.setItem('watched', JSON.stringify(watched));
};

export const getUserRatings = () => {
  const ratings = localStorage.getItem('userRatings');
  return ratings ? JSON.parse(ratings) : {};
};

export const setUserRating = (mediaId, rating) => {
  const ratings = getUserRatings();
  ratings[mediaId] = rating;
  localStorage.setItem('userRatings', JSON.stringify(ratings));
};

export const getUserReviews = () => {
  const reviews = localStorage.getItem('userReviews');
  return reviews ? JSON.parse(reviews) : {};
};

export const setUserReview = (mediaId, review) => {
  const reviews = getUserReviews();
  reviews[mediaId] = review;
  localStorage.setItem('userReviews', JSON.stringify(reviews));
};