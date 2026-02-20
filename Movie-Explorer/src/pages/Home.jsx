import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchMovies = async (query = "") => {
        setLoading(true);
        setError(null);
        try {
            // Use search/titles for queries, /titles for default
            const url = query
                ? `https://api.imdbapi.dev/search/titles?query=${encodeURIComponent(query)}`
                : `https://api.imdbapi.dev/titles`;

            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch movies');
            const data = await response.json();

            // Mapping exactly through data.titles
            setMovies(data?.titles || []);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch movies. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    // Initial load
    useEffect(() => {
        fetchMovies();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchMovies(searchTerm);
    };

    return (
        <div className="page home-page">
            <div className="search-filter-container">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                    <button type="submit" className="search-btn">Search</button>
                </form>
            </div>

            {loading && <Loader />}

            {error && <div className="error-message">{error}</div>}

            {!loading && !error && movies.length === 0 && (
                <p className="no-results">No results found.</p>
            )}

            <div className="movies-grid">
                {!loading && movies?.map(movie => (
                    <MovieCard key={movie?.id} movie={movie} />
                ))}
            </div>
        </div>
    );
};

export default Home;
