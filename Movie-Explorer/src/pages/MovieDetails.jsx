import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import Loader from '../components/Loader';

const MovieDetails = () => {
    const { id } = useParams();
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(`https://api.imdbapi.dev/titles/${id}`);
                if (!response.ok) throw new Error('Failed to fetch movie details');
                const data = await response.json();
                setMovie(data);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch movie details');
            } finally {
                setLoading(false);
            }
        };

        fetchMovieDetails();
    }, [id]);

    if (loading) return <Loader />;
    if (error) return <div className="error-message page">{error}</div>;
    if (!movie) return <div className="page">No movie found.</div>;

    // Strict mapping based on exact API structure
    const title = movie?.primaryTitle || movie?.originalTitle || "No Title";
    const year = movie?.startYear || "N/A";
    const genres = movie?.genres?.join(", ") || "N/A";
    const runtime = movie?.runtimeSeconds ? `${Math.floor(movie.runtimeSeconds / 60)} min` : "N/A";
    const rating = movie?.rating?.aggregateRating || "N/A";
    const plot = movie?.plot || "No description available.";
    const poster = movie?.primaryImage?.url || "https://via.placeholder.com/400x600?text=No+Poster";

    const favoriteStatus = isFavorite(id);

    const toggleFavorite = () => {
        if (favoriteStatus) {
            removeFavorite(id);
        } else {
            addFavorite(id);
        }
    };

    return (
        <div className="page movie-details-page">
            <div className="details-container">
                <div className="details-poster">
                    <img
                        src={poster}
                        alt={title}
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x600?text=No+Poster';
                        }}
                    />
                </div>
                <div className="details-info">
                    <h1>{title}</h1>
                    <div className="meta-info">
                        <span className="rating">⭐ {rating}</span>
                        <span className="date">📅 {year}</span>
                        <span className="runtime">⏱️ {runtime}</span>
                    </div>
                    <div className="genres">
                        <span className="genre-tag">{genres}</span>
                    </div>
                    <p className="description">{plot}</p>
                    <button
                        onClick={toggleFavorite}
                        className={`favorite-btn ${favoriteStatus ? 'active' : ''}`}
                    >
                        {favoriteStatus ? 'Remove from Favorites' : 'Add to Favorites'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
